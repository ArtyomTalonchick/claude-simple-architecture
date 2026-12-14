# Changelog

All notable changes to this plugin are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.5.3] — 2026-12-14

### Changed

- **The app's `logic` place is replaced by `utils` and `hooks`, and the plain function is a util or a UI
  function.** Tasks and stores had a pair of places seen by the path (`_tasks/` and `tasks/`, `_stores/` and
  `stores/`); functions and stateful logic had none. Now the app's folders are `tasks`, `stores`, `utils`,
  `hooks` and `types`: `utils/` holds the utils with users in two or more units, or among the app's tasks and
  stores, and `hooks/` the stateful logic with such users, both in folders named by subject. A plain function is
  a **util** — a computation, input to output: no task, no store, no screen, no I/O, the same in a unit and in
  the app — or a **UI function**, which may reach a store, act on the screen and call a task as a Presenter
  does. In a unit, a util in a file of its own lies in `_logic/_utils/`, no longer flat in `_logic/` by choice;
  UI functions and stateful logic stay flat there, and a small function with one user may still lie in its
  user's file. A task imports utils, not UI functions: a function a task calls that reaches a store is a step of
  the task. A UI function that two or more units share lies in `hooks/` too, and that place keeps the limits
  `logic` had: no store and no task, which come as arguments. The import table has rows for `utils` and `hooks`;
  `lib` and the ui-kit import neither. A folder named `hooks/` is still a folder named by the kind of code
  inside a unit, inside a place and in lib.
  **Config:** the keys `utils` and `hooks` set the two places, by default `src/utils` and `src/hooks`; the key
  `logic`, top-level or an app's, is a config error that names them, and `folders.logic` stays. The top-level
  `utils`, a config error since the place was removed, is a place again and is not `folders.utils`, a unit's
  utils folder. The card `core/logic.md` is replaced by `core/utils.md` and `core/hooks.md`; the model, the
  cards Plain function, A unit, Task, Store, Stateful logic and The ui-kit, `SKILL.md`, the config reference,
  the React and Zustand stacks, two additions, the session-start hook and the README follow, and the eval
  fixtures are moved by hand. A core text may now say `hooks`, as the name of the place only. Budgets: the group
  `model` is raised from 1,327 to 1,367 for the two new rows and the two variants, with the words taken from
  `places` (2,805 to 2,774: two short cards for one) and `kinds` (2,868 to 2,859); `stacks` is raised from 3,474
  to 3,477 for the React line on the app's hooks folder, with the words taken from `additions` (3,251 to 3,248).
  No total is raised.
- **A lib module reaches outside the process or wraps a package; a computation only the app uses is a util.**
  A module might also "only compute", so a one-line function with one user became a folder with an `index` —
  four such functions cost eight files in four folders. Now a module that only computes is allowed when lib
  modules or the ui-kit use it, which cannot import the app's utils folder; a computation that one lib module
  uses lies inside that module; and one that only the app uses is a **violation** as a lib module: it is a
  util, in the unit's utils folder or the app's. Modules of stateful logic or of error classes are not
  computations and stay as they were, and so does the import table: "lib modules that reach nothing outside"
  for the stores, utils, the ui-kit and types. The warning on a core with nothing of its module's subject no
  longer covers a computation, which stays inside the one lib module that uses it. The model and the card Lib
  follow (Q108), and the eval fixtures are edited by hand: seven computations move from lib to utils, four
  modules now wrap a package, and one warning of `flags-theme-and-position` is no warning. Budgets: the group
  `places` is raised from 2,774 to 2,787 for the new row of the card Lib (1,095 to 1,108), with the words
  taken from `model` (1,367 to 1,354), where the sentence on what callers do not learn is removed. No total
  is raised.
- **A computation that has a name is advised to become a util, and the reviewer reports the advice.** A
  filter with a sort, a chain of derived values, page arithmetic or a label chosen by several conditions, left
  as lines in the body of a Presenter, stateful logic or a task, reads better as a named function — even three
  lines with one user: the name says what the lines are for, and the function is tested alone. The card Plain
  function has a row for it: such a computation, or one repeated in two or more files, is `reported **advice**`
  to become one util, placed by its users — above its user only in a very short file, else in the unit's utils
  folder or the app's. A lone simple ternary or template string gets none. This widens the advice of a named
  function above the Presenter, which was not reported: that sentence of the card Presenter is removed, so the
  rule stands in one place. The reviewer agent lists such advice under a new part of its report, **Advice**,
  before Warnings; it is never a finding or a warning and is not counted, and advice a text calls "not
  checked" is still not reported. `docs/rule-format.md` names the two forms of advice (Q109). The Good example
  of the React file of Presenter calls a util in place of an inline filter. Budgets: the reviewer agent is
  raised from 1,500 to 1,528 for the new part of the report, with the words taken from `additions` (3,248 to
  3,220), from five files that were under their budgets; the group `kinds` stays at 2,859 — the card Plain
  function 386 → 449, from the cards Task 466 → 431, Presenter 425 → 411, Stateful logic 346 → 336 and Store
  369 → 365. Removed to make room, each stated elsewhere: in the card Task, the row "A step or a request only
  this task calls" (the row "A part with one user" of the card A unit, and the row of the server's module of
  the card Lib); in the card Stateful logic, the row "Calling a task", which only linked to the card Task; a
  reason in an example of the cards Plain function, Stateful logic and Store (their own rows). No total is
  raised. No eval case expects otherwise; none was edited or run.
- **A lib core that names the fields of the app's data is a violation, and the reviewer checks a core's types
  and logic for such names.** The card Lib said that a core holds "nothing of the app's needs", yet a core that
  imports nothing of the app passed the review while it typed the data the app hands it by the app's fields
  and compared it field by field — a tracker's context as a page path and flags. The card has a row for it: a
  core whose types or logic name a field of the app's data, not of its module's subject, is a violation with
  no import too; the core takes any object and treats its fields alike, and an adapter or the app names them.
  The fields of the module's own subject — the options of a request, a position's latitude — stay the core's.
  The reviewer agent has a line for it: a lib core is checked by what its types and logic name, not only by
  its imports (Q110). No budget is raised: the card Lib stays at 1,108 words and the reviewer agent at 1,528.
  Removed to make room, each stated elsewhere or an example: in the card Lib, "neither imports utils" (the
  import table of the model), "a subscription to the platform too" (the row "Reaching outside" and the Good
  example), the examples of stateful logic in the row of adapters, "a refresh" in the server's row (its last
  sentence), "flat beside it or an entry folder" (the card A unit, which the row links to), half of the advice
  on a core of its own module (the Good example shows it) and reasons in the examples; in the reviewer agent,
  three asides. No eval case holds such a core; none was edited or run.
- **A lib core may define a name of its own that a registry of the app also lists, and an adapter may only
  fix the type parameters of a generic core.** The card Lib called "a dependency by key" a name "defined
  outside lib", and did not say whose a name is when the core defines it and the app's registry lists it too:
  the reviewer flagged, as a judgement, a core that sends its own event by name and holds the time that
  defines the event. The row now says what is not such a dependency: a name the core defines and sends as its
  own — the event `returned`, which the app's registry lists too — or a value that defines it, the time
  away. Both are the module's subject, the registry only lists the name, and the dependency goes from the app
  to lib. A name of the app's data that a core reads or decides by stays a violation, and the app may still
  hand a name in through the module's configuration. The row of `adapters/` lists a generic core with its
  type parameters fixed as an adapter (Q111). No budget is raised: the card Lib stays at 1,108 words. Removed
  to make room, each stated elsewhere or an example: "it could move to another project as it is" (a reason of
  the row of `core/`), "never because a value changed" (the card Task, linked there), the examples of what
  the server's `request` and the app's functions do (the last sentence of the server's row),
  `TokenListener` (the card View), "however heavy" and words in the examples. No eval case holds such a core
  or adapter; none was edited or run.
- **A Presenter or stateful logic may call lib itself where a task would only pass the call on.** The model
  said that an action of the app is a task and the task calls lib; read strictly, every call of lib from a
  Presenter that is no value from outside needed a task of its own, and the reviewer decided such a call
  either way — an activity event sent next to the message in a handler's `catch` was flagged as a judgement.
  Law 4 now adds: either may call lib itself where a task would only pass the call on — no step, condition or
  store change of its own. The task stays the better way, as advice that is not checked, so the reviewer
  reports no finding on such a call. The cases are not listed: the code decides them, by what the task would
  hold. A call that comes with a store change, a second step or a condition on the app's data is still the
  task's job, and a function that only passes the call on is still a task by its kind, placed as one. The
  card Lib follows: a one-off act on the platform is called "as an action", no longer "by a task", and the
  Bad line of its example is a Presenter that calls a request and changes the store (Q112). The card
  Presenter and the reviewer agent are unchanged: the rule stands in the model, and the agent already reports
  nothing a text calls advice that is not checked. Eval graders edited by hand: three cases held such a call
  as a violation — `orientation-lock-and-hourly-forecast` is now clean, and `server-calls` and
  `quote-search-and-countdown` expect three findings in place of four, each with a `no-finding-on-…`
  grader for the Presenter. No budget is raised: the model stays at 1,354 words and the card Lib at 1,108.
  Removed from the model to make room, each stated elsewhere: "A place says where code lies" (the heading and
  the map), "Each import is checked by the places of both files and by their kinds" (the two tables, each
  "imports only what its row names"), two comments of the map (the definition of a unit, law 1) and a second
  "only". No case was run.

## [0.5.2] — 2026-12-11

### Changed

- **A part with one user may lie in its user's file, whatever its kind.** The rules let a type, a constant and a
  plain function with one user stay in the file that uses them, yet reported a named schema with one user, a step
  of a task above its task, and a timer or a listener inside its one user as a second thing in a file. Now there
  is one general case, with no exception by kind: a part with one user, not exported, may lie in its user's file
  while the file stays small and readable; past that it moves out beside its user. Still a second thing: a second
  View, Presenter or store, a second exported piece of stateful logic, task or schema, a function another file
  imports that is not what the file is named for, a file of unrelated functions. Law 5, the card of a unit, the
  card Task and the schemas addition say so. No budget is raised.
- **A middleware of the store library is part of the store.** The Zustand stack's Store says that wrapping
  `create` in a middleware of the library, `persist` included, is not reaching outside; two sentences on
  who may not subscribe or call the API, which the cards View and Store state, and a comment of the Good example
  were removed to make room.
- **The default of `folders.utils` is `_utils`**, as the other parts of a unit have an underscore — in
  `SKILL.md`, the session-start hook and the README. A project that keeps its plain functions in `_logic/utils/`
  and does not set the key sets `"folders": { "utils": "utils" }` or renames the folder.
- **An entry folder is an option, everywhere.** A file's parts had to lie in an entry folder at any size, but in
  a tasks folder, so a one-user function lying flat beside its user in a logic folder or a lib module was
  reported. Now the parts may lie flat beside their user or in an entry folder, in a logic folder, a tasks folder
  and a lib module alike; an entry folder that exists is checked as before. Its file named as the folder is
  imported by its path and needs no `index`. Law 2, the card of a unit and the card Lib say so.
- **Law 5 allows, it does not require.** The get and the set of one value may share a file named by their common
  noun, and files split by role — a holder, its reads, its writes — are as valid: the reviewer no longer asks to
  merge them.
- **The card Lib: the state, the adapters and the configuration of a module.** A holder of a module's state with
  several user files may be a folder as a closed store is — the holder, `reads`, `writes`, `index` — and one with
  a single user file lies beside it; the closed-store addition says it does not cover a lib module's state. The
  `adapters/` folder holds concrete things fitted to the app, a component — a View and a Presenter — with no
  store and no task among them, never a wrapper no one asked for. What a core does not know comes through its
  configuration or as an argument; the app hands in only its own functions, never one of the module's, and a
  decision of the app is a parameter or a prop, never a constant of lib.
- **Three cases have one answer.** A name no text sets is not judged — the reviewer agent says so; a one-user
  function beside its user is right; a schema with one user lies in its user's file or beside it, in lib too.
- Budgets of this change, inside the total of what is read on every run: `model.md` 1,316 → 1,327 and the card
  Lib 1,065 → 1,095, for the new rows, from the cards A unit 894 → 866 and The ui-kit 518 → 505, both under their
  budgets — the group of places is 2,816 → 2,805. Lines that the model or another card states were removed from
  the cards Lib and A unit to make room (Q100).
- The eval cases `search-box-price-tag-and-drafts` and `orientation-lock-and-hourly-forecast` expect no finding
  for a part lying flat beside its user; they were edited, not run.
- **A conversion only one loader calls is a part of that loader.** The card Lib named a conversion of the raw
  answer among the adapters and sent a file's parts to the row of parts, so such a conversion read two ways. It
  is a part: flat beside its loader in `adapters/` or in the loader's entry folder, both valid, and `index`
  does not export it. The row of parts and the Good example say so.
- **A fixture of one unit's or one lib module's tests lies with them.** A fixture that two test folders of one
  lib module use had no stated place. It lies in the lowest tests folder that covers the tests using it; the
  test infrastructure beside the start file holds the fixtures that units or lib modules share. The card of a
  unit says so.
- No budget is raised for these two. Removed to make room, each stated elsewhere: in the card Lib, the examples
  of subjects in its Place (the model) and two reasons of its Bad example (its Imports, the model); in the card
  of a unit, "each optional" (the model), that a store's own reads are part of the store (the card Store), where
  the parts of a long file go (the row of a part with one user) and two comments of its Good example (Q101). No
  eval case expects otherwise; none was edited or run.
- **The `index` of a lib module is advised to name what it re-exports.** The card Lib said that `index`
  re-exports what the module gives, and not how: when it re-exports everything a file exports, an export the
  file added for its neighbours inside the module becomes part of the module's API unnoticed. The row `index`
  now ends with advice — by name, so the API is read in one file and grows only on purpose. It is not checked:
  re-exporting everything of a file stays allowed and the reviewer does not report it.
- **Advice has one form.** A better way that the reviewer does not report is written at the end of the answer
  of its case as `advice, not checked: <the better way>`, the form the cards already used; `docs/rule-format.md`
  now says so. The reviewer agent already reports no advice and is unchanged.
- No budget is raised for this. Removed from the card Lib to make room, each stated elsewhere: a comment of its
  Good example that the row `core/` states, and one reason each of its Good and Bad examples that the model
  states (Q102). No eval case expects otherwise; none was edited or run.
- **Shared code whose users come in a later task is a warning, not a finding.** Shared code that no app uses
  yet, or that one app uses — a response schema whose reader comes in the next task — was a finding on one run
  and passed on another: the rules said nothing of shared code with no user, and the reviewer counted a planned
  user only when a later commit of the same task adds it. Now the several-apps addition has one row for both:
  shared code that one app uses, or none, is a violation, and it is a warning that names the planned users when
  the caller names the later task — an issue, a milestone — whose users make the place right. The reviewer agent
  counts a user of another task only where a text says so; inside an app nothing changes, and code is still
  placed by today's users.
- No budget is raised for this: the addition stays at 351 words and the reviewer agent at 1,500. Removed from
  the addition to make room, each stated elsewhere: that what two apps use goes to the shared package (the
  model, law 3), "Find first which apps use it" (the reviewer agent) and two reasons of its Bad example (its own
  rows) (Q103). No eval case names a planned user, so none expects otherwise; none was edited or run.
- **A chain of one-user parts lies as each of its files chooses.** "A file's parts may lie flat beside it" did
  not say how deep a chain nests — a loader, its conversion, a part of that conversion — so an entry folder was
  asked for the last part while the others lay flat. An entry folder is chosen per file: a part's own parts lie
  flat beside it or in its entry folder, at any depth, and none of the layouts is a finding. The card of a unit
  says so, in the row "An entry folder" and its Good example.
- **A part may be exported only for a test.** A test counts as no user and its imports are not checked, so such
  a part still has one user and may stay in its user's file — the row "A part with one user" of the card of a
  unit.
- **A script another tool runs is not checked.** A script an app's package ships for another tool lies outside
  the root level and the places, belongs to no app and is not checked: `SKILL.md` says so where it says what a
  file of an app is.
- No budget is raised for these three. Removed to make room, each stated elsewhere: in the card of a unit, where
  code another unit needs moves and where a part with a user outside its entry's folder moves (law 3, now
  named), that the start file lies beside the root level's folder (the model's map) and a comment of its Good
  example; in `SKILL.md`, that the rules name each folder by its default (the model) (Q104). No eval case
  expects otherwise; none was edited or run.
- **A subject's lib module stays independent of the module that feeds it.** Of a general ability found in the
  core of a subject's module — polling, in a module of feature flags — the card Lib said "a lib module of its
  own, the subject's module adapters over it", so the subject's module imported the general one and the way its
  values are delivered became part of it. Now the general ability is still a lib module of its own, a warning
  as before, and the card advises that the subject's module does not import it: it exposes a function that
  takes new values, and a task of the app's tasks folder, called by the start file, connects the two. It is
  advice, not checked — an import of one lib module by another stays allowed. The Good example shows the three
  parts: the server's module, the polling and the flags, with the task that connects them. The sentence "the
  app hands in only its own functions, never one of the module's" is now "the app hands in no function of the
  module itself", so that this task may hand one module a function of another. No budget is raised: phrases the
  model or the same card states were removed from the card Lib to make room (Q105). The rubric of one grader of
  the eval case `flags-theme-and-position` named the old answer and was edited, not run.
- **A named function above the Presenter is advice.** A returned value that held a condition and a
  transformation in one line reads better built in a small named function above the Presenter, which the
  Presenter only calls. The row "A value that may be absent" of the card Presenter now ends with that advice. It
  is not checked: the inline form stays allowed and the reviewer does not report it.
- **A planned user of a later task makes a placement a warning inside an app too.** A task and its store with
  one unit user, kept in the app's tasks and stores folders beside a pair of the same shape that has two, were
  placed by law 3 with that one user whatever was planned. Now the reviewer agent reports such a placement under
  Warnings, naming the planned user, when the caller names the later task that adds it — as it did for a later
  commit of the same task, and for the shared package. With no later task named nothing changes: mirroring a
  sibling adds no user, and the code lies with its one user unless the project writes an exception.
- **A router's redirect component is markup of a View.** The React stack did not say whether a View may return
  `<Navigate>`. It may, by a ready address: the row "Markup, in JSX" of the React file of View shows it. The
  Presenter decides the redirect and builds the address.
- Budgets of this change, inside the group of kinds: the card Presenter 419 → 425, for the advice, from the
  cards Task 479 → 476, Stateful logic 346 → 344 and Plain function 383 → 382, each under its budget. The React
  file of View stays at 501 words and the reviewer agent at 1,500. Removed to make room, each stated elsewhere:
  in the card Presenter, "not a violation" after the warning (the reviewer agent) and a reason of its Bad
  example (its own row); in the React file of View, a sentence of its Adds that states no rule (Q106). No eval
  case expects otherwise; none was edited or run.
- **Starting a long-lived subprocess and reading it is one purpose of one file.** A lib core that starts a
  long-running subprocess once, with listeners that outlive the call, and returns its last sample was left as a
  judgement call: a listener counted as a second thing in a file. The rules of this release already answer most
  of it — the start and its listeners, not exported and used only by the read, are parts of its file, and the
  last sample is state of the module, in its core. The row "State that outlives a call" of the card Lib now
  settles the rest: a holder with one user file lies in or beside that file, and a subprocess's start and read,
  both exported, are one purpose by law 5 — they may share a file, and files split by role stay as valid. No
  budget is raised: the card stays at 1,095 words. Removed to make room: "elsewhere, a violation" after "only
  in a core" (the same row says it) and "a task calls lib" in its Bad example (the model, law 4); "the size,
  kept up to date" of its Good example is now "the current size" (Q107). No eval case expects otherwise; none
  was edited or run.

### Fixed

- **A config with the removed `utils` key is told what to do, first.** The session-start hook named the key —
  at the top level and in an app of `apps` — as a config error below the resolved values, and said where the
  code goes but not that the key is deleted. Now the config errors come before the resolved values, and the line
  says to delete the key and move the code of its folder to lib. `references/config.md` says the removed key is
  the top-level or an app's one, so it no longer reads as `folders.utils` of the default config in `SKILL.md`;
  its line on a missing file, which `SKILL.md` states, was removed to make room.

- **A review is no longer skipped when a subagent has no `architecture-reviewer` agent type.** The plugin declares
  the agent as Claude Code's documentation asks — `agents/architecture-reviewer.md`, found by default, named
  `simple-architecture:architecture-reviewer` — yet a subagent's Agent tool was not offered the type and answered
  «not found»: the documentation names no such limit and no setting of a plugin that lifts it. Now `SKILL.md`
  says what to do then: give the agent's file to a general-purpose agent as instructions, or follow it yourself,
  and say which ran. Budgets: `SKILL.md` 800 → 825, from the additions 3,276 → 3,251 — the files
  `several-apps/unit.md` 361 → 351 and `translation-texts/view.md` 250 → 235, both under their budgets — since
  `SKILL.md` was at its budget.

## [0.5.1] — 2026-12-08

### Changed

- **A lib module of one kind may hold any kind, error classes among them.** The card Lib let a module that
  reaches nothing outside hold, beside `index`, plain functions or stateful logic, and any other file was a
  violation — so the plugin's own `lib/errors/`, with the `NotFoundError` a server's handler answers with, broke
  it. Now those kinds are examples: plain functions, stateful logic, error classes or any other kind, still one
  kind per module; a module of two kinds has `core/` and `adapters/`, as before. `tickets-server` grades that its
  module of error classes gets no finding (Q91).

## [0.5.0] — 2026-12-08

### Changed

- **There is no `utils` place: its code is lib modules by subject.** The line between utils and lib moved with
  the implementation — date formatting that wraps a package tomorrow, a helper that gains a storage read, changed
  its place and every import of it. Now lib holds modules by subject — `lib/dates`, `lib/debounce` beside
  `lib/api` — whose callers import `index` and do not learn whether the module reaches outside, wraps a package or
  only computes; reaching outside happens only in a core. A module may have `core/` and `adapters/`, neither
  required, and one that reaches nothing outside may be `index` and files of one kind. The cases of the card Utils
  that still hold — no import of the app, no dependency by key, no knowledge of the app by meaning outside
  `adapters/`, no store, a type exported by its file, stateful logic that takes the task as an argument — moved to
  the card Lib, and the card Utils is removed. In the model every row that ended at utils ends at lib: the ui-kit,
  the types and the stores import only lib modules that reach nothing outside. The shared package counts as the
  types or lib of the app that imports it. A `utils` key of the config, at the top level or in an app, is a config
  error that names `lib`: move each subject of `utils/` into `lib/` as a module with `index`, import it through
  `index`, and drop the key. The eval fixtures moved their `utils/` into lib modules, with their path graders and
  rubrics (Q91). Budgets: the card Lib 810 → 1,035 and the card The ui-kit 525 → 535, from the 450 of the removed
  card Utils; the model 1,259 → 1,265, from the group of places, 2,935 → 2,929 — the model's new rows do not fit
  its old budget.
- **Small functions may stay in the file that uses them.** Law 5 made every second function in a file a
  violation, so a task's `buildRequestParams` and `normalizeAnswer` became files of three lines whose only reader
  was the file next to them. Now law 5 says a file holds its thing with the plain functions only it uses, and
  that functions of one purpose — the get and the set of one value — are one thing, in a file named by their
  common noun. The card of a unit says such a function is part of its thing above it or inside it; still a second
  thing are a function another file imports that is not what the file is named for, a file of unrelated functions
  (`helpers`), a function with its own state and lifecycle, and a second View, Presenter, piece of stateful logic,
  task, store or schema; a file past `maxFileLines` moves its functions out, and its thing becomes an entry folder
  with its parts. New eval case `quiz-page-size-reports-and-invites`; `four-small-units` now has its second
  function imported by another file, and `toolbar-about-and-notes` leaves the function inside a task alone (Q92).
  Budgets: the model 1,265 → 1,295 and the card of a unit 755 → 830, from the group of places, 2,929 → 2,899 —
  the new rows do not fit the old budgets.
- **A request with one caller may lie in its task's file.** The card Lib said the module of the app's server is
  functions, one per request, so a request that only one task sends lived in `lib/api/adapters/`, and deleting the
  task left it behind. Now the card Lib says the module holds its core's `request` — the token, a
  refresh, a retry — and a function per request over it: in `adapters/`, fit for a request with many callers, or,
  with one caller, above that task, over `request` from `index`, which then exports it. Only the endpoint, the
  params and the answer's shape move; the core stays in lib either way. The card Task says such a function is part
  of the task, as a plain function only it uses (law 5). The choice is free per request, with no key of the
  config. New eval case `reviews-ratings-and-comments` (Q93). Budgets: the card Lib 1,035 → 1,096, and the card
  Task 441 → 479 with the group of kinds 2,794 → 2,832, from the group of places, 2,899 → 2,861 — the new rows do
  not fit the old budgets.
- **An entry folder's entry may be named `index`.** Law 2 fixed the entry of an entry folder — a logic file, a task
  or a store with parts only it uses — as the file named as the folder, so `loadBooks/index` was a violation,
  though it is as common and as clear as `loadBooks/loadBooks`. Now law 2 and the card of a unit allow either
  name for an entry folder's entry, both side by side in one project, with no key of the config; a folder with
  both files has two entries and is a violation, and from outside only the entry is imported. A unit's entry is
  still the file named as its folder, and a closed store and a lib module still have `index`. New eval case
  `book-list-tags-cart-and-footer` (Q94). Budgets: the model 1,295 → 1,298 and the card of a unit 830 → 849, with
  the group of places 2,861 → 2,880, from the cards Plain function 388 → 383, Store 375 → 374 and View 350 → 346,
  with the group of kinds 2,832 → 2,822, and from the addition of several apps 375 → 368, with the group of
  additions 3,295 → 3,283 — the new words do not fit the old budgets.
- **A unit's plain functions may lie in a folder of their own.** A unit with many small plain functions had them
  flat in its logic folder, mixed with the Presenter and stateful logic. Now the card of a unit allows a plain
  functions folder inside the logic folder, by default `utils/`, set by the new key `folders.utils`: it holds the
  unit's plain functions only — each a file or an entry folder — and no stateful logic, task or store. It is
  optional and chosen per unit: all of a unit's plain functions lie flat or all in the folder; flat stays valid,
  and the reviewer asks no project to switch. The folder is never shared: a function another unit needs still
  moves by law 3. Any other folder named by the kind of code in a logic folder (`hooks/`, `helpers/`) is a
  violation. The top-level and per-app `utils` key is still a config error that names `lib`; `folders.utils` is
  another key, and the session-start hook accepts it and names the folder. The card Plain function shows the
  folder in its Good example. New eval cases `price-list-and-tag-filter` and `search-box-reviews-and-cart-badge`
  (Q95). Budgets: the card of a unit 849 → 883, from the cards The app's logic folder 395 → 363 — its row on
  folder names repeated the model's — and The ui-kit 535 → 533, within the group of places; the cards A unit and
  Plain function and `config.md` were shortened to fit.
- **A unit that renders nothing may hand the app's data to a lib module.** The card Lib named one way for a
  module to get the app's data — an access token, the current user: a task the start file calls sets the module
  up with functions of the app. A listener — a unit such as `TokenListener` whose View shows nothing, and whose
  Presenter's effect hands a store value to the module's setter (`setAccessToken(token)`) — would have been
  reported as an effect on a store value and a module set up outside a start task. Now the card Lib names both:
  the start task recommended, the listener allowed. A value the module changes itself — a refreshed token —
  returns through a callback the app passed in, and lib still imports no store and no task. The React stack's
  Task allows an effect that only hands a store value to a lib setter, as it calls no task, and advises a unit of
  its own for it, so the store's changes re-render only that unit; the card View says a View may show nothing.
  New eval case `token-listener-header-and-orders` (Q96). Budgets: the card Lib 1,096 → 1,099, within the group
  of places; the React stack's Task 490 → 516, from the React stack's Presenter 246 → 238 and Type 300 → 297 and
  the Zustand stack's README 110 → 104, Store 475 → 472 and closed store access 500 → 494, within the group of
  stacks — the new rows do not fit the old budgets; the card Lib, the card View and the React stack's Task were
  shortened to fit.
- **Nine cases the cards left open are settled.** A project's reviews met cases where the cards were silent or
  disagreed. Now the card Lib says an act on the platform that returns nothing — taking a screen wake lock — is
  called through an adapter of stateful logic when tied to a screen's lifetime, and by a task when it is a one-off
  action; a subscription to the platform lies in a core, the stateful logic over it is its adapter; reading the
  device clock is not reaching outside, and a ticking timer is stateful logic; a file in `adapters/` with parts
  only it uses is an entry folder by law 2, a flat file stays fine until it has parts. The React stack's Stateful
  logic no longer calls a function that keeps a listener with no hook a hook: it is a lib core, and the hook over
  it its adapter. The card of a unit says the View's style file at the unit's root (`Clock.module.css`) is part of
  the View. The card The ui-kit says a component may read style variables with fallbacks of its own — CSS custom
  properties — as a styling API when they change only the look, while a value that changes meaning or behaviour
  is a prop, and that a theme token named by a domain is advice to rename it by its look, not a violation. The
  app's logic folder may import the types of the ui-kit — a shared function that builds a ui-kit prop takes its
  type instead of repeating its union: the model's row of logic, the card The app's logic folder and the card The
  ui-kit say so. The card View says a value the Presenter read from a store, passed to a child with no Presenter,
  is a plain data prop. The README says a session started on an older version keeps loading it until restarted.
  New eval cases `wake-lock-clock-and-forecast`, `battery-storage-cards-and-tokens` and
  `orientation-lock-and-hourly-forecast` (Q97). Budgets: the card View 346 → 368, with the group of kinds
  2,822 → 2,844, and the cards A unit 883 → 894 and The ui-kit 533 → 544, from the model 1,298 → 1,291 and the
  cards Lib 1,099 → 1,088 and The app's logic folder 363 → 339, with the group of places 2,880 → 2,865; the React stack's Stateful
  logic 462 → 469, with the group of stacks 3,467 → 3,474, from the addition of several apps 368 → 361, with the
  group of additions 3,283 → 3,276 — the new rows do not fit the old budgets. Rows that repeated the model or
  another row were removed to make room: the card Lib's on a module named by the kind of code, on imports between
  the core and the adapters and on an import past `index`; the card The ui-kit's on a value from outside; the card
  The app's logic folder's on stateful logic that runs a task and on a call of lib; the model's list of a unit's
  parts, which its map shows.
- **A local type derived from a constant stays local; a prop that names a place is a variant; a table may show
  no part.** Two rows of the card Type fit a type derived from a constant that only its own file uses, law 4 was
  read as a ban on a shared component's one prop that says where it sits, and the card View had no example of a
  table where a key shows nothing. Now the card Type says a type derived from a constant lies with the constant
  when other files import it, and one only the file declaring it uses stays there. Law 4 of the model names the
  options it bans — `fromTap`, `forCheckout` — and says a closed set of places a shared component supports, each
  with its own look and behaviour, is a variant, not a caller, with a Good example: a `place`, card or row. The
  card View says a key that shows no part is an empty row of the table, and the React stack's View shows it as a
  `null` row read as `{Content && <Content />}`. New eval case `recipe-search-saved-and-save-toggle` (Q98).
  Budgets: the model 1,291 → 1,316, and the cards Type 475 → 488 and View 368 → 379 with the group of kinds
  2,844 → 2,868, from the cards Lib 1,088 → 1,065 and The ui-kit 544 → 518 with the group of places 2,865 →
  2,816; the React stack's View 488 → 501, from its README 131 → 130 and A unit 265 → 253, within the group of
  stacks — the new words do not fit the old budgets. Text that repeated the model was removed to make room: the
  card Lib's row on an import of the app, the card The ui-kit's row on where a component that knows the app goes
  and its sentence on a value from outside, the model's sentence on types and logic going up the picture, and the
  React stack's words on where a `hooks/` folder is a violation.
- **Two older rows agree with this release.** The card Presenter allows a value read from a store for a child
  with no Presenter, as the card View does, and the card Stateful logic puts a listener free of the UI framework
  in a lib core, as the React stack does.

## [0.4.2] — 2026-12-07

### Added

- **A general core is a lib module of its own; an adapter reaches outside only through a core; an inner function
  with a lifecycle of its own is a second thing.** A core with nothing of its module's subject — polling while the
  page is visible, in a module of feature flags — passed the test of `core/`, an adapter that read the platform's
  storage itself was only a judgement, and an inner function with its own timer and listener passed as part of the
  call it closes over. Now the card Lib says a core with no name, type or value of its module's subject, that does
  not reach that subject either, is a lib module of its own, with the subject's module as adapters over it, and a
  function of it that reaches nothing outside is utils — a **warning**, a judgement of degree; and that only a core,
  of the module's own or of another, reaches outside — an adapter that does is a violation, with a line in its Bad
  example. The card of a unit says that an inner function with its own state and lifecycle — a timer, a listener —
  that could take what it needs from the call as arguments is a second thing in a file, a violation. New eval case
  `flags-theme-and-position`: such a core and such an inner function, an adapter that reads the storage itself,
  and the polling and a comparison of objects in the core of a module of flags, reported as warnings. Budgets
  moved between groups: the card Lib 735 → 810 and the card of a unit 665 → 680, the group of places 2,800 →
  2,890, from the group of additions, 3,400 → 3,310, whose files are given 3,225 — the new rows do not fit the old
  budgets, and the places had no words left in their group.
- **A function used as the value of one option is part of the file's one thing, inline or named.** A fixed default
  of a task's own option, named beside the task, was reported as a second thing in the file, and a function named
  beside a hook and passed as an option of a call was a finding where the same body written inline passed. Now
  the row "A second thing in a file" of the card of a unit says that a function with no other user that is the
  value of one option — a default, an option of a call the thing makes — is not a second thing, written inline or
  named in the file; it is one with a second user, or with its own state and lifecycle, as an inner function is.
  New eval case `orders-invoices-cart-and-flags`: such a default named and inline, a load function named beside a
  hook, and a default that a second task imports, a violation. Budgets moved between groups: the card of a unit
  680 → 695, the group of places 2,890 → 2,905, from the group of additions, 3,310 → 3,295, whose files are given
  3,225 — the row does not fit the old budget, and the places had no words left in their group.

- **An option is named by what the code does, never by who calls it.** A task called from several places, each
  wanting another behaviour on a failure, took one option whose values named the screens that call it, and the
  reviewer passed it: the task then knows its consumers, and a new caller changes it. Now law 4 of the model says
  that options and props — of a task, a lib module, a ui-kit component, any code — name what the code does, never
  a caller, a screen or a scenario, and the reviewer reports such an option. Stated once in the model, not in each
  card, so it fits the model's budget with no budget moved. New eval case `shows-genres-news-and-home-feed`: a
  task whose `scenario` option takes the screens that call it, a violation, and one whose `onFailure` option names
  what a failure does, left alone.
- **A type derived from a constant lies with it; a union of several functions' results is placed by its users.**
  The type of a registry's keys, declared next to the registry, could be read as a plain type that must move to
  its one user file, and a union of the result types of sibling functions — the result type of none of them — had
  no row of its own. Now the card Type says a type derived from a constant's keys or elements is part of the
  constant's API and lies with it, and the row "The type of a function's parameters or result" says a union of
  several functions' result types is the API of none, placed by its users. New eval case
  `status-legend-fields-and-badges`: the type of a constant's keys beside it in a constants file with one user,
  and a union in a types file with two users, left alone, and a union declared in the file of one of its
  functions, which one other file uses, a violation. Budgets moved between groups: the card Type 442 → 475, the
  group of kinds 2,800 → 2,833, from the group of stacks, 3,500 → 3,467, whose files are given 3,435 — the new
  words do not fit the old budget, and the kinds had no words left in their group.
- **A UI app's route table is its root entry.** A data router whose routes tie each page to a loader, or to a guard
  that reads a store and redirects, had no place: the root View may not import a loader, the root Presenter may not
  import the pages, the start file may not import them either, and the units over every page that hold links need
  a parent inside the router. Now the model says that a root level that builds the routes has an entry of no kind
  of its own, as an app with no UI has; the card of a unit, row "The root level", says that this entry has no
  Presenter and imports the pages and their layout — child units — and the loaders and guards of the routes, parts
  in its logic folder that import tasks, stores, plain functions and types; and the React file of the card names
  the data router: `App.tsx` builds it and renders `<RouterProvider>`, a guard is a `loader` that returns
  `redirect()`, and the layout, the root route's `element`, holds `<Outlet />` and the units over every page as its
  child units, with a route table in its Good example and one beside `main.tsx` in its Bad. New eval case
  `orders-sign-in-and-nav-bar`: such a route table with a loader and a guard, left alone. Budgets moved: the model
  1,250 → 1,259 and the card of a unit 695 → 730, from the slack of the card of the ui-kit, 550 → 525, of the card
  View, 360 → 350, and of the card Task, 455 → 446 — the group of model 1,250 → 1,259, of places 2,905 → 2,915, of
  kinds 2,833 → 2,814, so what is read on every run stays at 6,988; in the stacks, the React file of a unit 150 →
  265 and the React README 125 → 131, from the 32 words of the group no file had and the slack of the Zustand file
  of the card Store, 525 → 475, and of the React files of the cards Stateful logic, 475 → 462, View, 500 → 488,
  Task, 500 → 490, and Presenter, 250 → 246 — the new rows do not fit the old budgets, and neither the model nor the
  cards had words left.

### Changed

- **The server module of lib may own the session's token and refresh.** The card Lib kept the session out of the
  module of the app's own server: a task read the token and passed it in, so every task of the user needed a
  wrapper, and two requests refused at once each sent a refresh. Now any lib module may be set up on start by a
  task of the app's tasks folder with functions of the app — the server module with a read of the token and a
  refresh — and still imports no store and no task; its core reads the token at each request and shares one
  running refresh, a state of the module. A step the core runs that knows one endpoint's answer — a refresh request
  that turns a refused token into nothing — comes to the core as a function and lies with the adapter or the task
  that passes it. The card of a unit lets the start file call such a task, and the card Type says that a
  function's full type that another type is built from — a callback's — lies with that type. Two other lines of
  the card Lib are said in fewer words. New eval case `profile-session-and-analytics`: the design left alone,
  beside a core of another module that imports a store. Budgets moved within their groups: the card Lib 650 → 735
  and the card of a unit 650 → 665, from the card of the ui-kit, 650 → 550, which uses 525; the card Type 400 →
  425, from the card View, 400 → 375, which uses 346 — the new rows do not fit the old budgets.
- **An effect may run a task when a value from outside the app changes.** The card of a task called every effect
  that watches a value and calls a task a violation, whatever the value, and the reviewer reported an effect that
  checks a token read from the hash of the address again when another link opens in the same tab, and one that
  asks the first page again when a polled feature flag changes the page size. Now the card tells the two apart by
  where the value comes from: on the app's own data — state, props, a store — the effect stays a violation, and the
  handler that changed it calls the task; on a value from outside — the address, a value a lib adapter keeps up to
  date — it is allowed, as no handler of the app sees the change, and a handler that writes the address leaves the
  task to that effect. The React file names a route param, the query, the hash and a value of a lib hook, and its
  Good example loads by a flag; the row "Who calls it" of the card Lib says an effect on such a value may call a
  task, and two lines of that card are said in fewer words. New eval case `catalog-admin-and-wishlist`: an effect
  on a flag and one on the hash left alone, and one on a store value that a task wrote, a violation. Budgets moved
  within their groups: the card of a task 400 → 455, from the card of stateful logic, 400 → 360, which uses 346,
  and the card View, 375 → 360, which uses 346; the React file of a task 475 → 500, from the words the group of
  stacks had left — the new rows do not fit the old budgets.
- **A parent may hand its child units a handler they share.** A handler that several sibling child units use — it
  calls a task and shows a message on a failure — had no place the rules allowed: the card Presenter let a parent
  hand a child no handler, the app's logic folder may not import the ui-kit, and a logic folder is never shared, so
  the only way left was a copy in each child, and the reviewer reported the handler handed down on every run. Now
  the row "The props a parent gives its child unit" of the card Presenter allows a handler that does more than call
  a task, shared by two or more child units, from the parent's logic folder; one that only calls a task stays a
  violation. The card Type says the type of such a handler lies in the parent's types file, which the children
  import, so no logic file imports a child's entry. New eval case `settings-flags-and-account-card`: a save handler
  shared by two kinds of row and its type, left alone, and a handler that only calls a task handed to a child, a
  violation. Budgets moved within the group of kinds: the card Presenter 400 → 419 and the card Type 425 → 438,
  from the card Store, 400 → 380, which uses 374, and the card Plain function, 400 → 388, which uses 383 — the new
  words do not fit the old budgets.
- **Server rules: a branch on the request, the type a middleware sets, a module heavy with a framework.** A handler
  that resets a value when a query field is missing and sets it otherwise was reported as an order of business
  steps; the type of what a middleware puts on the request, read by the routes of two units, was asked for in the
  app's types folder on one run and accepted in the middleware's file on another; and a middleware over a framework
  and a schema library fitted neither lib nor utils. Now the row "An order of business steps in a handler" of the
  addition of an app with no UI says that calling one task or another by what the request holds — which field
  came, which method — is the handler's routing, not a condition that makes a task. The row
  "The type of a function's parameters or result" of the card Type says it lies in the function's file however
  many units read it, and the task addition of an app with no UI says what a middleware sets on the request is its
  result, its type declared in its file. The card Utils says that wrapping a package, however heavy, is not
  reaching the world outside: such code is placed by its kind — the weight of a package is not checked — and the
  task addition says a middleware is a task however much of a framework it wraps. New eval case
  `flags-and-favorites-server`: a handler that calls one of two tasks by whether a query field came, a middleware
  over the framework and a schema library in its unit's tasks folder, and a middleware of the app's tasks folder
  whose file declares the type the routes of two units read, left alone, and a handler that joins two tasks by a
  condition on the app's data, a violation. Budgets moved: the addition of a unit with no UI 400 → 410 and that
  of a task 200 → 230, from the words the group of additions had left; the card Type 438 → 442, from the card of
  stateful logic, 360 → 356, which uses 346 — the new words do not fit the old budgets, and the card Type keeps
  the words it had left for the next change.
- **The eval suite is compared by the runs a case passed, so one run's noise stops no release.** The baseline
  kept one run of most cases, so a case that passes two runs of three read as a regression whenever its one run
  failed. Now `evals/baseline.json` keeps how many runs of each case passed, and `evals/compare.mjs` takes one
  run of three as the noise: a case below the baseline by no more is named `below`, by more on fewer than three
  runs is `RUN AGAIN`, and only by more on three runs a `REGRESSION`. Each case that failed a run is named with
  the graders that failed and in how many runs, and `--keep` leaves out a run that ended on an API error.
  `docs/evals.md` lists the known noise of a run. The baseline itself is not recorded anew yet: it still keeps
  the runs of 0.3.4, and three runs of every case follow in #151.

### Fixed

- **The reviewer gives one finding per violation, and only the version it read.** A task that calls a read hook
  was listed once by the addition of closed store access and once by the React file of the card Task, in every
  run of `zoom-feedback-and-density`, and some runs gave a rules version that was not read. Now the agent file
  says that the texts that name one line — a card and what adds to it, or an addition and a stack file of another
  card — are one rule and one finding, naming each, and that a file wrong only by using or passing on what another
  finding names has no finding of its own. It reads the version from the manifest two folders above the rules
  folder, by a path it builds from that folder, and copies it — never a version from its context or the caller;
  what is not there is `unknown`. Three lines are said in fewer words, so the agent stays at its budget of 1,500.
  `docs/evals.md` gives each case that failed for these reasons on the baseline of 2026-12-01 a reason from kept
  reports.
- **A schema whose one user is the unit's entry lies at the unit's root.** A route's body schema used only by the
  file that builds the route passed the review in the logic folder in one run and was a finding in another. Now
  the row "Where the file lies" of the addition of schemas says a schema lies in the logic folder for a user
  there and at the unit's root for the entry — a route's body schema beside the file that builds the route, not in
  the logic folder. Eval case `flags-and-favorites-server` gets a third route module whose body schema, used only
  by its entry, lies in its logic folder — a violation — and its graders take both kinds of slash in a path.
  Budget raised: the addition of schemas 375 → 400, from the words the group of additions had left — the row does
  not fit the old budget.
- **The example of an app with no UI keeps its schema beside its one user.** The Good example of the addition kept
  `orderSchema` at the root of its unit while the handler in the logic folder checked the body by it, against the
  row "Where the file lies" of the addition of schemas. Now the entry that builds the route checks the body by it,
  and the handler gets the checked body.
- **The card of a unit names a function with its own timer or listener as a second thing first.** The row "A
  second thing in a file" gave the exemptions first — a function that closes over values of its call, or one
  option's value — and the violation only after them, so in `flags-theme-and-position` an inner function with a
  timer and a listener of the page's visibility passed in two runs of three and was a judgement in the third. Now
  the row says first that a function with its own state and lifecycle — a timer, a listener — is a second thing
  even declared inside another, with no other user, closing over its call or as an option's value, since it can
  take what it needs as arguments; and then that a store's own reads, and a function with no state of its own and
  no other user that closes over its call or is an option's value, are not. Budgets moved to the card of a unit, 730 → 755: from the
  card Logic, 400 → 395, and from the group of kinds, 2,814 → 2,794 — the cards Stateful logic 356 → 346, Store
  380 → 375 and Task 446 → 441, the words they had left — to the group of places, 2,915 → 2,935.
- **The reviewer lists a misplaced file at that file, not at its importer.** In `clock-rating-and-gallery` every
  run found all five misplaced files, but one run listed the shared component with one user at the import line of
  its user, and another the store above its only user at the task that imports it, so the path graders failed.
  Now the line "One finding per violation" of the agent file says that a finding about where a file lies gives
  that file's path, not its importer's. The line "Cannot review" names its cases as the stops of sections 1–3,
  so the agent stays at its budget of 1,500.
- **The reviewer starts a finding about a place with the unit that has to move.** The line above spoke of "a
  file", and a unit is a folder: in one run of three of `clock-rating-and-gallery` the shared component with one
  user was still listed at the import line of its user. Now the format of a finding says that a finding about a
  place starts with the path of what has to move — a file, or a unit by its entry — never with a user's, which is
  named only in Why; the clause about a file leaves the line "One finding per violation". The heads of Findings and
  Warnings and the line "Cannot review" are said in fewer words, so the agent stays at its budget of 1,500.
- **A View may negate a ready flag.** The React file of the card View named no `!`, so in one run of six of
  `event-form-checks` the reviewer reported `disabled={!canSave}` in the form's View as a judgement, while other
  clean cases pass the same `!`. Now the row "Markup, in JSX" names `disabled={!flag}` beside `{flag && <A />}`.
  `docs/evals.md` gives the runs of `event-form-checks` and the reported line.

## [0.4.1] — 2026-12-06

### Changed

- **An adapter may come before its first caller.** The row `adapters/` of the card Lib said "code fitted to a need
  the app has, not ahead of one", and the reviewer reported an adapter with no caller yet — a module built as the
  base of the next tasks. Now the row says an adapter may come before its first caller, and names what is ahead
  of a need: a conversion no one asked for, a second shape of the same answer. Lib is not placed by its users
  (law 3). Four rows of the card are said in fewer words. New eval case `greeting-and-location`: a clean tree with
  a lib module whose adapter no file calls. No budget raised.
- **A general ability over an element may be a lib core.** The row of the card Lib "Acting on an element the UI
  itself owns … the UI's work" made the reviewer report a lib core that scrolls to the start of the element it is
  given, with reduced motion respected, as the UI's work. Now the row says the call on the UI's own element — its
  focus, its selection, measuring it, finding it — stays in the UI, and a general ability over any element may be a
  lib core that the UI calls with its element, by the test of `core/`: it could move to another project as it is.
  Six other lines of the card are said in fewer words. New eval case `search-results-and-scroll`: a clean tree with
  such a core and a Presenter that calls it with its own list. No budget raised.
- **A module that wraps a package is not lib by that.** The card Lib made lib the place of the modules that hide
  an integration with anything outside the app, and the reviewer took any module that wraps a package — a hash
  over the runtime's crypto, request checks over a framework — for a lib module and asked it for `index`, `core/`
  and `adapters/`. Now **Place.** says an integration is with anything outside the process, and code that reaches
  nothing outside is not lib, whatever package it wraps; the card Utils says wrapping a package is not reaching
  the world outside. One other line of the card Lib is said in fewer words. New eval case `note-and-checksum`: a
  clean tree with a function of utils that hashes a text over the runtime's crypto. No budget raised.
- **A schema built inline for one call is part of that call.** The addition of schemas gave every schema a file of
  its own with its inferred type, and the reviewer called a judgement each schema built in a call and used there
  once: one derived from another, a combinator over one, a primitive. Now a row says such a schema is part of that
  call until it gets a name, a second user or a type, a hand-written one included. The row "Where the file lies" is
  said in fewer words. New eval case `event-form-checks`: a clean tree with the three shapes. No budget raised.
- **A schema's inferred type only when a file names it.** The addition of schemas said a schema's file declares the
  type inferred from it, and the reviewer reported a schema with no such type — one a server handler only checks a
  request by, where nothing names the type. Now the type is asked for only once a file names it, and is then
  declared in the schema's file as before; a schema no file takes a type from needs none. No budget raised.

### Fixed

- **A logic file's import of another unit's props type is settled.** The card of a unit said a logic file imports
  no entry, "its own unit's too, even for a type", while the card Type said the users of a props type import it from
  the View. Now a logic file imports from another unit's entry — a ui-kit component's too — only a type of that
  unit's API, and
  nothing from its own unit's entry: a Presenter that returns a child's props ready may name the child's props type.
  New eval case `address-form-and-footer`: a clean tree with that import from a child's entry and from a ui-kit
  entry. No budget raised.
- **A lib module may call the module of the app's server.** The card Lib said the server module is "called by
  tasks", so the reviewer reported a lib module — a module of feature flags that polls the server — that calls it,
  while the row "What a module imports" allows other lib modules through their `index`. Now the app's code calls
  the server module in tasks, and a lib module calls it through its `index`. New eval case `beta-banner-and-flags`:
  a clean tree with a flags module that polls the server through the server module. No budget raised.

## [0.4.0] — 2026-12-01

The rules are rewritten as a model: seven kinds of code, the places of an app and five laws on one page, a card
per kind and per place, additions read by condition and stack files that add to the cards. The entries below
tell it change by change; this is what a project that follows 0.3.4 does.

### Moving a project from 0.3.4

What breaks:

- **The root level is a folder of its own.** The default of `root` is `src/App`, not `src`. Move the root unit —
  its entry, `_logic/`, `_stores/`, `_components/`, the child units — into `src/App/`, or set `root` to the
  folder it lies in. The start file and the test infrastructure stay beside that folder.
- **The pure zone is three places beside the root level.** What lay in `<root>/lib/` is split: the ui-kit to
  `src/ui-kit/`, the code that knows nothing of the app to `src/utils/`, and only the modules that hide an
  integration stay in `src/lib/`.
- **Every request, storage access and platform subscription lies in a module of `lib`** — a folder with `index`,
  `core/` and `adapters/`. The kind "generic I/O" is gone: a task calls `lib` for an action of the app, a
  Presenter or stateful logic takes a value with no business meaning through an adapter.
- **The app's `tasks`, `stores` and `types` folders lie beside the root level**, with a new `logic` folder. The
  tasks folder holds tasks and the parts of tasks only: a function that more than one task or unit uses moves to
  `logic/`, and a types file or a constants file of the tasks folder to `types/`.
- **With `apps`**, each app's root level needs a parent folder of its own (`client/src/App`), or every place of
  each app set apart.

What to rename:

| In 0.3.4 | Now |
|---|---|
| `"root": "src"`, or no `root` | `"root": "src/App"`, or no `root`, with the root unit moved |
| `folders.lib` | `utils`, `uiKit` and `lib`, each a path relative to the project root |
| `folders.uiKit` | `uiKit`, a path relative to the project root |
| `lib` for the whole pure zone | `lib` for the modules that hide an integration; `utils` and `uiKit` for the rest |
| `tasks`, `stores`, `types` under the root level | the same keys, each a folder beside the root level; `logic` is new |
| The rules "View and Presenter", "Stateful logic and plain functions", "Tasks", "Types and constants" | the cards View, Presenter, Stateful logic, Task, Plain function, Store, Type |
| The rules "Levels", "Placement by users", "Entry folders", "One thing per file", "Imports" | the laws of `references/model.md` and the card "A unit" |
| The rule "Pure zone" | the cards "Utils", "The ui-kit" and "Lib" |
| The rule "The app's folders" | the places of `references/model.md` and the card "The app's logic folder" |
| The rule "Closed store access" | the addition "Store: closed store access", read when `storeAccess` is `"closed"` |

An old key is reported at session start as a config error that names the new one; no default stands in for it.
A project's own rule files and written exceptions that name a rule of 0.3.4 name the card, the addition or the
law instead: the reviewer's findings do. `folders.components`, `folders.tasks`, `folders.logic`,
`folders.stores`, `maxFileLines`, `storeAccess`, `stack`, `apps` and `shared` are as before.

### Added

- The `architecture-reviewer` agent reviews code as it lies on disk, with no diff: the caller passes a folder or
  files to review "as they are" and the path of the project root. The reviewer reads every file under the path in
  full, counts every line as added, reads the config at the root the caller names and runs no git or shell command
  — Read, Grep and Glob only — so it works in a folder with no git history. The users of a file are searched in
  the whole project, and the first line of the report names the source, for example
  `source: src/orders/, as it is`. The diff modes are as before. Word budget raised to fit: `README.md` 600→650 — the file was
  at its budget.
- The frame of an eval suite for the `architecture-reviewer` agent, in `evals/`, run with `claude plugin eval` and
  not by `node --test`: one trial case with a small fixture project that holds four known violations, one in each
  unit, and graders for the file and the reason of each finding and for the number of findings — never the name
  of a rule. One run checks several violations at nearly the cost of one. A run needs no
  shell, on Windows too. How a case is written and how the suite is run: `docs/evals.md`.
- Eval cases for the reviewer on the kinds of code — View and Presenter, stateful logic and plain functions, tasks,
  stores, types and constants: for each kind a fixture with three or four known violations and a clean tree that
  must give no finding, and a clean case for a task that runs its own store change through a callback its caller
  passed. `docs/evals.md` lists the cases; their results are in `evals/baseline.json`, where three of them fail
  on the number of findings and are kept.
- Eval cases for the reviewer on places and imports — levels, placement by users, entry folders, the app's
  folders, the pure zone, imports, one thing per file: 27 known violations in seven fixtures, each rule with three to
  five of them, and three clean trees that must give no finding. `docs/evals.md` lists the cases; their results
  are in `evals/baseline.json`, where all of them pass.
- Eval cases for the reviewer on what depends on the config and on errors it made before: a pair with one tree
  under `"storeAccess": "direct"` and `"closed"`, the number of items of a closed store's list read by one caller,
  a constant a function or a schema is built on, a shared schema of which one app uses only the inferred type, the
  config values the report states, an exception known only from the prompt, two apps that set `lib` with roots in
  one parent folder, and an app with no UI with one violation and as a clean tree. Ten cases; `docs/evals.md`
  lists them — their results are in `evals/baseline.json`, where one fails on the number of findings and is
  kept — and describes the graders for what a report must not say and for its warnings.
- The first baseline of the eval suite, of 2026-11-29 — replaced by the one of 2026-12-01 below, its numbers
  kept in `docs/evals.md`: one run of each of the 32 cases on the rules of 0.3.4,
  with the commit, the model, the time and the cost, and two more runs of each case that failed. 24 cases pass;
  `docs/evals.md` lists the eight that fail, each with its three runs and the reason — a gap in the rules, a weak
  case or a run-to-run difference — in place of a result for every case. `evals/compare.mjs` compares two results
  case by case — passed to failed, failed to passed, the number of findings, the graders that changed — ends
  with an exit code of 1 on a regression, and does not compare the results of two models; with `--keep` it writes
  the kept form of a result, with no path of the machine it was run on.
- Eleven more cases in the reviewer's eval suite: tests and the test infrastructure, the inside of a closed
  store's folder and how it is used, a config that renames every folder, several apps over a shared package,
  imports, tasks, the pure zone, and two clean trees of forms the reviewer once took for violations. Their results
  are in `evals/baseline.json`; `docs/evals.md` no longer asks for a fixture of its own for each past error.
- The model of the rules on one page, `skills/simple-architecture/references/model.md`: the seven kinds of code
  with the question that decides each, the places of an app — a unit and its parts, the app's folders, the base
  (`utils`, the ui-kit, `lib`) and the shared package — the five laws, and two tables of imports, by place and by
  kind, with a map of an app's folders and a diagram of the imports. It is the base the cards are derived from, and the skill and the reviewer read it first. After
  the owner's review it also says that the questions of the kinds are asked top-down and the first yes decides,
  what a closed store is, and that code of the shared package counts as the utils, types or lib of the app that
  imports it. Word budget: 1,250.
- The format of a card and of an addition read by condition, in `docs/rule-format.md`: a card per kind of code or
  per place — its question or definition, its row of an import table of the model, an optional table of cases, one
  Good and one Bad — and an addition named as the card it adds to, in a folder named as its condition. A new case
  goes to `docs/questions.md`, to a line of a card's table or to an addition, never to a new paragraph of a card.
  `test/word-budgets.json` holds two totals — 17,000 words for the whole rule text, 7,000 for the model and the
  cards — split into groups; `node --test` holds the groups within the totals, the files of the new layout within
  their groups, and every card and addition to its template. A budget is raised only inside the totals, and the reason is
  written in this file.
- The core rules "View and Presenter", "Stateful logic and plain functions", "Tasks" and "Types and constants" are
  replaced by seven cards — View, Presenter, stateful logic, task, plain function, store, type — in
  `references/core/`: each with the model's question, its row of imports, a table of cases, one Good and one Bad,
  about 2,600 words in place of 6,600. A task may run its own store change through a callback its caller passed:
  the change stays in the task, which imports nothing of the UI. The reviewer and the skill read the model before
  the core. The decisions the cards no longer carry in their text stay in `docs/questions.md`. The cases of an app
  with no UI, of schemas, of translation texts and of a library's state in the ui-kit are not in the cards: they
  are left for the additions read by condition.
- A callback that reaches a task as an argument is not reported: only what a task imports and calls directly
  counts, so a task may run its own store change through a callback of the UI side, and a task that imports the
  screen transition itself is a violation as before. Written into the card of a task and "Task: React"; a plain function "that a task calls" is now one "that a task imports". No word
  budget raised.
- The app's logic folder (default `logic/`, config key `logic`) has a card, `references/core/logic.md`: it
  holds the functions and stateful logic that know the app and have users in two or more units, or among the app's
  tasks and stores. It imports `lib`, the types folder and `utils`, and no store and no task: a subscription to a
  store lies with the store's reads, stateful logic that runs a task takes it as an argument, and a business
  request is still a task's. Code with one user stays with that user. **The app's tasks folder now holds tasks and
  the parts of tasks only**: a plain function on the app's data that more than one task or unit uses is a
  violation there and moves to the logic folder. Word budget of the card: 400, in the group of the cards of places; no other budget raised. Two eval cases,
  `paid-orders-and-cart-total` and `order-summary-and-cart-bar`: such a function in the tasks folder and a logic
  file that imports a store are findings, the same function in the logic folder is none. Their results are in the baseline of 2026-12-01.
- **Breaking: `lib` holds modules that hide an integration, and the kind "generic I/O" is gone.** A new card,
  `references/core/lib.md`: a lib module hides the platform's API, the app's server, an outside service or an SDK
  — the app needs the result, and how it is got does not matter to it. A module is a folder named by its subject
  with `index` as its only entry, `core/` (general abilities: nothing of the UI framework or of the app's needs,
  the raw answer) and `adapters/` (code fitted to a need the app has); adapters import the core, never the
  reverse. Its code always lies in `core/` or `adapters/`, never beside `index`, and no empty folder is made. A
  module imports `utils`, the shared package and other lib modules through their `index`, no store and no task;
  its adapters may also import the app's types folder. Who calls it is decided by meaning, not by the I/O: an
  action of the app is a task, and the task calls `lib`; a value from outside with no business meaning — the
  window size — a Presenter or stateful logic takes directly, through an adapter. The module of the app's own
  server holds functions only, one per request, called by tasks. Getting a value from outside the app or sending
  one out — the network, a storage, geolocation, an SDK — outside `lib` is a violation; acting on an element the
  UI itself owns (focus, scroll, selection) stays where it is. State that outlives a call is a detail of the
  module, never a store. The card of a plain function no longer names generic I/O or the check that only a task calls it. To update: move each request, storage
  access and platform subscription into a module of `lib`, with its code in `core/` or `adapters/` behind an
  `index`. Word budget of the card: 650, in the group of the cards of places, which keeps 650 for the card of a
  unit; no other budget raised. Two eval cases, `layout-note-and-trial-button` and
  `window-width-and-trial-start`: an import past a module's `index` and a core that imports an adapter are
  findings, a Presenter that takes a value through an adapter is none. Their results are in the baseline of 2026-12-01.
- **Breaking: the five laws of the model are stated once, and a unit has a card.** The core rules "Levels",
  "Placement by users", "Entry folders", "One thing per file" and "Imports" are removed: where code lies is law 3
  of `references/model.md` with the card of the place, and what may import what is its two tables of imports.
  A new card, `references/core/unit.md`, names the parts of a unit's folder and holds the cases the laws do not
  settle: what the logic folder and its tasks folder hold, entry folders and their parts, who imports a Presenter,
  the root level, the start file and what it imports, tests and the test
  infrastructure, a second thing in a file and the file limit. About 650 words in place of 5,500; word budget of
  the card: 650, which fills the group of the cards of places; no budget raised. The model is unchanged. Moved to
  the additions read by condition: the cases of several apps and the shared package beyond the model's
  paragraph, the entry of a unit with no UI, an error class of the base, a store entry folder that picks an
  implementation, a server store that imports the client of its own database, one schema per file. No longer in
  the rule text: the advice on integration tests and on when to import by a relative path. Shared behaviour of the UI is no longer "a component, never
  shared logic": a function or stateful logic that two units use lies in the app's logic folder or in utils, by
  law 3. **A constants file in the app's tasks folder is now a violation**, as a types file there is: a constant
  the app's folders share is placed as a type, in the types folder. The skill, the reviewer and the stack files point at the card or at the model in place of the removed
  files; the cards of utils and of the app's logic folder link to the card of lib. To update: move a constants
  file of the app's tasks folder to the types folder.
- **The rules of rare cases are read by condition, as stacks are.** Six additions in
  `references/additions/`, each a folder named as its condition with a file named as the card it adds to:
  `no-ui/` (the app's `stack` names no UI stack: the entry of a unit and a route's handler, a middleware as a
  task, a store over its own database or with several implementations, a start file per runtime),
  `several-apps/` (the config has `apps` or `shared`: what the shared package holds, an import from another
  app), `closed-store-access/` (`storeAccess` is `"closed"`), `schemas/` (the change holds a schema),
  `translation-texts/` (the change reads a text from translation resources by a key) and `ui-kit-state/` (the
  change holds a ui-kit file that keeps data longer than one call). An addition never overrides the model. The
  core rule "Closed store access" is now the addition `closed-store-access/store.md`, with the same checks; the
  cards of a unit, of the ui-kit and of lib no longer hold the cases of an app with no UI, of a library's state
  and of the shared package. `SKILL.md` lists the additions with their
  conditions, the reviewer decides every condition before it reads any addition, and the first line of its
  report names the additions read — `additions: schemas`, or `additions: none`. The React stack says it is a UI
  stack. Word budgets, all inside the group of the additions (3,400): 1,150 for closed store access, 225, 200 and
  400 for the three files of an app with no UI, 375 for several apps, 375 for schemas, 250 each for translation
  texts and a library's state; `core/README.md` 300→200, now inside its group. No total raised. Two eval cases,
  `sign-up-help-panel-and-notices` and `counter-and-name-field`: three additions met with a violation each, and
  no condition met. Their results are in the baseline of 2026-12-01.
- **The React and Zustand stack files add to the cards.** Each is written as an addition and named as the card it
  adds to: `stack/react/` holds `view.md`, `presenter.md`, `stateful-logic.md`, `task.md`, `type.md` and
  `unit.md` in place of `view-presenter.md`, `stateful-logic-and-functions.md`, `tasks.md` and
  `types-and-constants.md`; `stack/zustand/` holds `store.md` in place of `stateful-logic-and-functions.md`, and
  `closed-store-access/store.md` — in a folder named as its addition, read only when that addition is — in place
  of `closed-store-access.md`. A stack file says only what its technology adds — the names the card's cases have
  in its code — so what a card or an addition already states is gone from the stacks, the flag that only repeats
  the presence of a value, the translation texts and the state of a ui-kit library among them: about 3,300 words
  in place of 4,870, inside the group of the stacks (3,500). The examples call the app's server through `lib`, and
  a `use…` function that calls no hook is a task or a plain function by meaning, not by reaching the server. With
  closed store access, the Zustand file no longer forbids a Presenter to call the read hook of an
  `AbortController`: it is data of the store with its read and its write as any other. In the core the kind is
  "stateful logic" only: `hooks/` as an example of a folder named by the kind of code moved from the cards to the
  React stack. `SKILL.md` and the `architecture-reviewer` agent read the files a stack's README lists.
  `docs/rule-format.md` describes a stack file, and `node --test` holds each to the addition template, to the
  name of what it adds to and to its README, and the core to no "hook". No budget raised.

### Changed

- **The reviewer's report is tightened by what the eval runs showed.** A place that breaks a card and an addition
  or a stack file that adds to it is one finding that names both, not two. The list of findings holds findings
  only — no numbered entry for a file that is not flagged — and the report has no part the format does not name:
  no list of clean files, no notes. The rules version of the first line is read from `plugin.json`, and the
  examples of the agent file show `<version>` in place of a number a run could copy. A rule file that should be
  read and was not is a stop, not a review. **A review of code as it is with a folder named and no project root
  takes that folder as the root; with no config there every default applies, and a warning says so** — with a
  root named and no config the review stops, as before. The agent file is still inside its 1,500 words: the
  additions are paid for by shorter wording, its `description` no longer lists what the rules consist of, and no
  budget is raised.
- The eval suite grades more of a report (`docs/evals.md`). A `path-…` grader takes the file anywhere in the
  line of a finding, so a finding that names two files passes whichever comes first. A new grader,
  `findings-list`, fails a list with more or fewer numbered entries than the known violations. `help-panel-two`,
  whose store file is wrong in several ways at once, no longer grades the number of findings but that no finding
  lies outside its three files. The rubrics hold one claim each. Three graders for what a report says outside its
  findings — the version of the first line, no empty Warnings part, no rule file named as not read. Two new
  cases, `search-box-price-tag-and-drafts` (a part beside its entry, a Presenter at a unit's root, a store in a
  logic folder) and `notes-server` (no config and no project root named), and a spec that sets and reads the
  object of a closed store in `photo-grid-and-share-link`; their results are in the baseline of 2026-12-01.
- `evals/compare.mjs --two-models` compares the results of two models, for the control run before a release;
  without the option two models are refused as before.
- **The reviewer, `SKILL.md` and `README.md` point at the model, and every file of the rule text is inside the
  totals.** `SKILL.md` lists what is read always — the model and the cards of the seven kinds and the five places
  — and what by condition: the six additions with their conditions and the stacks, with the files a stack's
  README lists. The `architecture-reviewer` agent reads the same way and takes the conditions from `SKILL.md`;
  it keeps how to review — the project, the diff, the rules folder, the users of a file, exceptions, the report —
  and no longer repeats what the cards, the additions and the stack files say: its reminders "on every run alike",
  on a callback of a task, on a state update during render and on store access are gone, each held by the text
  it belongs to. The report is as before; the rule a finding names is the heading of a card, an addition or a
  stack file, or a law of the model. The core rule "The places of an app" is removed: what it said is the places
  and the table of places of `references/model.md`, the cards of the places and `references/config.md`. Two
  statements moved: the model says that the app's types folder holds the constants the app's folders share and
  that the tasks folder holds no types file and no constants file, and the card of a store says which stores lie
  in the app's stores folder. `README.md` shows the map of an app's folders with the config key of each.
  `docs/rule-format.md` no longer has the rule template. Word budgets: the reviewer 2,100→1,500 and `SKILL.md`
  1,000→800, each now the budget of its group; `test/word-budgets.json` has no list of old files, so the two
  totals — 17,000 and 7,000 — cover every file. No budget raised.
- **Breaking: the pure zone is split into three places, and every place of an app lies beside its root level.**
  The one folder `lib/` for everything that knows nothing of the app is replaced by `utils` (functions and
  stateful logic that know neither the app nor the world outside), the ui-kit (generic UI: components, the theme,
  toasts) and `lib` (the modules that hide an integration with the world outside). With the app's types folder,
  logic folder, stores folder and tasks folder they are the seven places of an app outside its levels: each lies
  in the folder that holds the root level's folder, never inside a level, and what each imports is stated once, as
  the table of places in `references/model.md`. The core rule "Pure zone" is replaced by the cards
  `references/core/utils.md` and `references/core/ui-kit.md` (word budgets 450 and 650, in the group of the cards
  of places). The ui-kit imports utils only — a value from outside reaches a component as a prop — and its
  theme and toasts lie in it. The rules of lib modules are in their own card, `references/core/lib.md`.
- **Breaking: the config.** New keys `utils`, `uiKit`, `lib` and `logic`, next to `tasks`, `stores` and
  `types`, at the top level and in each app of `apps`: each a folder relative to the project root, beside the
  root level, by default named `utils`, `ui-kit`, `lib`, `logic`, `tasks`, `stores` and `types`. The default of
  `root` is now `src/App`, not `src`. Two apps that resolve one folder for the same place are a config error; it
  replaces the error for apps that set `lib` with roots in one parent folder. The session-start hook names the
  seven places of each app. How to move a config of 0.3.4:
  - `folders.lib` and `folders.uiKit` are removed, and each is reported as a config error that names the new
    keys. Delete them, and set `utils`, `uiKit` and `lib` only where a folder is not at its default.
  - `lib` no longer names the whole pure zone. Move the ui-kit out of it to `<parent of root>/ui-kit` (or the
    folder `uiKit` names), with the theme and the toasts; move the functions and stateful logic that know nothing
    of the app to `<parent of root>/utils`; leave in `lib` only the code that reaches the world outside — requests,
    storage, the platform's API. A `lib` folder that still holds a `ui-kit` folder is reported as a config error.
  - A pure zone inside the root level (`<root>/lib`, the old default) is gone: move it beside the root level as
    above. A key of a place that names a folder anywhere else is ignored and named.
  - A project whose root level is the source folder itself (`"root": "src"`, or no `root`) moves its root unit —
    the entry, `_logic/`, `_stores/`, `_components/`, the child units — into a folder of its own, `src/App`, and
    sets `root` to it or drops the key; the start file and the test infrastructure stay in `src/`, beside it.
  - The app's `tasks`, `stores` and `types` folders, when they lay under the root level (`<root>/tasks`), move
    beside it too.
  - With `apps`, give each app's root level a parent folder of its own (`client/src/App`, `server/src/app`), or
    set every place of each app apart.
- Three points of closed store access, from a project that moved its stores to it. **Who reads the handle of
  "the latest call wins" is no longer judged**: the card of a task says only that a task cancels its ongoing call
  through a handle kept in a store, and "Store: Zustand" no longer makes a Presenter, stateful logic or a View
  that selects or aborts the `AbortController` a violation — in both modes it is state as any other, so under
  `"closed"` every read has both forms with no exception. The addition says that the length of a list and a
  field of an item picked by id are readings of the store's data, whatever the number of callers — a read that
  computes for one user, such as a page's title, is a violation as before — and that a test's use of the store
  object is never a violation: it may import the store file, set and reset its state, and read the whole state
  in an assertion. The eval case `faq-and-open-counter` already holds the count with one caller. No budget
  raised; the rule text is 7 words shorter.
- The follow-ups of 0.3.4, read again after the rewrite. **A Presenter or other stateful logic may call a read
  function of a closed store, in a handler and elsewhere**: the addition of closed store access names it as
  allowed, where it named neither a violation nor a permission; a read subscription in a task or a plain
  function, and any call from a View, are violations as before. A new eval case, `photo-grid-and-share-link`,
  holds a Presenter that calls a read function in a click handler and must give no finding; its result is in the baseline of 2026-12-01. Two repeats are gone: the addition of schemas no longer states the condition of the app's types
  folder — a schema file lies there when a type with the same users does — and the reviewer's line on a written
  exception names no kind of code. The other gaps and repeats of that list were settled by the model, and
  `docs/questions.md`, Q69, says where. Lines of `SKILL.md` and of the reviewer that ran past the margin are
  wrapped. No budget raised.
- **The eval fixtures lie in the places of the model, and the suite was run on the rewritten rules**
  (`docs/evals.md`). Every fixture written for 0.3.4 moved: the root unit into `src/App/`, the old `lib/` split
  into `utils/`, `ui-kit/` and `lib/`, the config keys renamed, each app of a fixture with several apps given a
  root level of its own, and every request of a task moved into a lib module with `index`, `core/` and
  `adapters/`. No case lost its violation; `docs/evals.md` lists the twelve whose violation changed its form or
  whose tree changed to stay clean. The additions of an app with no UI, of several apps and of closed store
  access are graded on the first line of the report in older cases, and `help-panel-one` grades
  `additions: none`. `zustand-stores` no longer grades the number of findings: a server call in a store breaks
  two cards. **The new baseline, `evals/baseline.json`, is of 2026-12-01**: 52 cases on `claude-sonnet-5-5`, 43
  passed in the suite's run, and none of the nine that failed misses a known violation — `docs/evals.md` gives
  each with its runs and the reason, eight of them run twice more, and keeps the numbers of the baseline of
  2026-11-29.
- What the suite showed on the rewritten rules, fixed. **A test lies beside its code or in a tests folder
  there**: the card of a unit had lost the tests folder the rules of 0.3.4 named, and a spec in one was reported
  as a judgement. **A handler of a Presenter or of stateful logic may call a Zustand store's `getState()` and
  `setState()`**: the stack file named them as the API of a task and a plain function only, and a Presenter
  that set a store's state was reported. In the `architecture-reviewer` agent: a review of a folder named with
  no project root no longer stops on a missing config — the text read as if the named folder were a root the
  caller named; a version that was not read in `plugin.json` is never stated; and the count line gives the
  number of entries of the list, where an entry that names two rules was counted twice. Word budgets: no budget
  and no total raised — the agent file is at its 1,500 words, paid for by shorter wording elsewhere in it, and
  the whole rule text is 16,132 words of 17,000.

## [0.3.4] — 2026-11-27

### Added

- The app's types folder (default `types/`, config key `types`, at the top level and in each app of `apps`), next
  to its tasks folder and stores folder, outside every level. It holds the types that two or more files use, at
  least one of them in the app's tasks folder or stores folder; a type with one user stays with that user. Any code
  of the app outside the pure zone may import it, and its files import only that folder, the pure zone and the
  shared package, so a store of the app's stores folder can now name a shared type. The types file of the app's
  tasks folder is gone: its types go to the types folder; the constants file there stays. The rule "The app's
  tasks and stores folders" is renamed "The app's folders". The session-start hook reads and checks `types` as it
  does `tasks` and `stores`, and passes its value. Word budget raised to fit: `core/app-folders.md` 650→800 — the
  file was at its budget, and the third folder with its checks and examples does not fit after shortening.
- Optional closed store access: the config key `storeAccess`, at the top level and in each app of `apps` —
  `"direct"`, the default, the rules as they were, or `"closed"`; any other value falls back to `"direct"` and the
  user is told. Under `"closed"`, the new core rule "Closed store access" makes every store of a stores folder a
  folder named as the store: the store file with data only, `reads` — a private getter with a read function and a
  read subscription over it — `writes`, plain functions named `…InStore` that change only their own store, and
  `index`, which re-exports the two and is all that code outside the folder imports; the store object's own API
  outside the folder is a violation. No type leaves the folder: the types of the data lie in the level's types
  file or the app's types folder. A store of the pure zone, a server store over its own database and a store with
  several implementations stay as they are in both modes. "Closed store access in Zustand" adds `createStore` of
  `zustand/vanilla` with a name without `use`, a read hook over `useStore(store, getter)`, and read functions and
  writes over `getState()` and `setState()`; "Stateful logic in React is a hook" says a read subscription is a
  hook. "Stateful logic and plain functions", "One thing per file", "Entry folders", "Imports", "Types and
  constants" and "A Zustand store" link to the rule. The session-start hook reads and checks `storeAccess` and
  passes its value, and the reviewer checks the mode the config names and reports nothing of `"closed"` under
  `"direct"`. Word budgets: new `core/closed-store-access.md` 1250 and `stack/zustand/closed-store-access.md` 750;
  raised to fit, each file being at its budget: `SKILL.md` 950→1000, `references/config.md` 600→650, the reviewer
  agent 1650→1700, `stack/react/stateful-logic-and-functions.md` 850→900,
  `stack/zustand/stateful-logic-and-functions.md` 850→900.

### Changed

- A runtime schema is no longer a plain function (the 0.3.3 rule): it is a data shape written as a value, placed
  where a type with the same users goes and imported by whatever may import that type, so a store can import a
  schema and its type with no exception. Its one difference from a type is a file of its own — one schema per
  file, named as the schema, with the inferred type declared in it: beside its one user; at the level's root,
  beside the types file, for two or more users within a level; in the app's types folder when a file of the
  app's tasks folder or stores folder is among its users; in the shared package for two apps; in its module in
  the pure zone. A schema two files of one unit use moves from the logic folder to the level's root. "A View
  imports none" is removed — a schema called in a View is a computation, which "View and Presenter" forbids; a
  schema in a constants file stays a violation. The rule now lies in "Types and constants"; "Stateful logic and
  plain functions", "One thing per file", "Levels", "Placement by users", "The app's folders", "Imports" and
  "Tasks" follow it, and the reviewer checks a schema as a type. Word budgets: `core/types-and-constants.md`
  700→900 — the schema rule moved there; `core/imports.md` 1650→1700 — the file was at its budget;
  `core/stateful-logic-and-functions.md` lowered 1800→1700.
- A constant a schema or a function is built on — one it uses in its own code — and that its callers need (a
  length limit a form names in its hint) is now part of its API, as the type inferred from a schema and the type
  of a function's parameters are: it is declared in the file of the schema or function and imported from there by
  name, however many files do, in an app as in the shared package. A constant the schema or function does not use
  itself is not part of its API and goes to the constants file by its users. "Types and constants" no longer
  contradicts the example of "Imports"; "One thing per file" follows it, and the reviewer reports no finding on
  such a constant, on every run. Word budgets raised to fit: `core/types-and-constants.md` 900→1000 — the new
  check and its examples do not fit after shortening; the reviewer agent 1700→1750 — the file was at its budget.
- An app that uses only the type inferred from a schema of the shared package now counts as a user of that schema:
  a schema one app checks data by, while another app only types its request by the inferred type, stays in the
  shared package, and a hand-written copy of the type is not the fix. Code only one app uses, with no type another
  app needs — a path schema only the server checks — still goes to that app. Written into "Imports", in the shared
  package's allowed targets, its violation and both examples; the reviewer reports no finding on such a schema on
  every run. Word budget raised to fit: `core/imports.md` 1700→1750 — the file was at its budget.
- "One thing per file" now decides a function declared inside a body. One that closes over the values of one
  call — its parameters or locals — and has no user outside that call is part of the body, in a task, a Presenter,
  stateful logic and a plain function alike. One that closes over nothing of the call is a file-level function
  written inside the body, and is a second thing as one at file level is; a function at file level that the thing
  is split into stays a violation. The check is by where the function is declared and what it closes over, not by
  its length. The reviewer decides the case the same way on every run. Word budgets raised to fit:
  `core/one-thing-per-file.md` 450→550 and the reviewer agent 1750→1800 — both files were at their budgets.
- "View and Presenter": a View shows or hides a part, or chooses one of two, by a ready value that is there or
  not, as it does by a ready flag, and the Presenter decides whether the value is there — it returns none when the
  part is hidden for any reason. A flag a Presenter computes only as the presence of a value it also returns
  (`hasImage` next to `imageSrc`) is now a violation. A separate flag stays right when showing and presence
  differ: a value that is there but counts as empty (a count of zero), a choice by a ready key, a value the View
  needs while the part is hidden. "View and Presenter in React" says it is the same case as
  `{pagination && <Pagination {...pagination} />}`. Word budgets raised to fit: `core/view-presenter.md`
  1200→1300 and `stack/react/view-presenter.md` 1150→1200 — both files were at their budgets.
- Two apps of one config that both set `lib` and whose `root` folders lie in the same parent folder are now a
  config error: the session-start hook names the apps and the folder and says each app needs a parent folder of
  its own. The apps are still used and their other files are checked as before; until the config is fixed, a
  start file and test infrastructure in the shared folder — and a tasks, stores or types folder two of those apps
  have in common — are files of no app, which the reviewer does not check and names under Warnings. Word budgets
  raised to fit: `references/config.md` 650→750 and the reviewer agent 1800→1850 — neither had text to cut.

### Fixed

- "A Zustand store" no longer contradicts "Pure zone": only a store file of the app lies in a stores folder, a
  level's or the app's, and a store of the pure zone lies in the folder of its subject. Such a store is made by
  `create` and named `use…` as any store; its hook is called by stateful logic of the pure zone and the Presenter
  of a ui-kit component, and a plain function of the pure zone reaches it through `getState()` and `setState()`.
  Word budget raised to fit: `stack/zustand/stateful-logic-and-functions.md` 750→850 — the file was at its budget,
  and the pure-zone store check with its example does not fit after shortening.
- The reviewer stated project facts it had not read: a config value named as its default though the config set
  it, and a project exception cited from a file that was no longer there — the text came from the agent's
  context, not from the repository. It now states a fact about the project only when it read it in the repository
  in that run, and names what it did not read as "not read", never as missing. A config value is named as its
  default only when its key is absent from the config — with `apps`, absent from that app. A project exception
  known only from the context is read in the file the context names; when the file or the text is not there, it
  is not applied and is named under Warnings. An exception the caller gives is applied as given. Word budget
  raised: the reviewer agent 1850→1950 — three lines that repeated the agent's own text were cut first, and the
  rest is new text.
- "Levels" said that a logic folder holds nothing but the Presenter, stateful logic, plain functions, the tasks
  folder and tests, while a schema with one user lies beside that user: it now names such a schema too.

## [0.3.3] — 2026-11-26

### Changed

- "Stateful logic and plain functions" says that a runtime schema — a value that describes a data shape and checks
  data against it — is a plain function written as data, not a constant: it is placed and imported as a plain
  function, a View imports none and a constants file holds none. "One thing per file" says that a schema with its
  inferred type is one thing, a part of it with no other user stays in its file, and two schemas with users of their
  own in one file are a violation. "Types and constants" says that the inferred type is part of the schema's API,
  declared in the schema's file. The reviewer checks a schema as a plain function on every run, and reads a
  project's written exception that names schemas as covering every schema file. Word budgets raised to fit: the
  reviewer agent 1400→1500, `core/stateful-logic-and-functions.md` 1650→1800, `core/one-thing-per-file.md`
  350→450, `core/types-and-constants.md` 500→550.
- "Pure zone" says that state the pure zone keeps — such as a queue of messages a library component shows — is a
  store of the pure zone: it lies in the folder named by its subject, next to the code that fills it, and a
  `stores/` folder there is named by a kind. A plain function and stateful logic of the pure zone and the Presenter
  of a ui-kit component reach it, other code only through them, and a View that imports it is a violation. "A pure
  function reaches no store" and "a ui-kit component reads no store" now mean the app's stores. "View and
  Presenter" and "View and Presenter in React" say that a Presenter that hands its View a store's object, for a
  library component that subscribes to it by itself, is not a pass-through; "Imports" counts the pure zone's state
  as a store, and the reviewer reports the View, not the Presenter. Word budgets raised to fit:
  `core/pure-zone.md` 1400→1600, `core/imports.md` 1600→1650, `core/view-presenter.md` 1150→1200,
  `stack/react/view-presenter.md` 1100→1150.
- "Types and constants" says that the type of a function's parameters or of its result is part of its API: it is
  declared in the function's file and imported from there by name, however many files do, while a type the function
  only uses still goes to the types file; and that the users of a type in a types file are the files outside it, so
  a type another type there is built from stays. "Levels" says that with `lib` set the start file lies beside the
  root folder, in the folder that holds `root`, and that the test infrastructure — a test runner's setup file,
  fixtures shared by the tests of two or more places — lies in one folder beside the start file: only its place is
  checked, and code other than tests that imports from it is a violation. `SKILL.md` and `references/config.md`
  count both as files of their app. "Pure zone" says that generic text fixed in a ui-kit component is not the app's
  text, whether its user can replace it or not. The reviewer decides each of these cases the same way on every run.
  Word budgets raised to fit: the reviewer agent 1500→1600, `SKILL.md` 900→950, `references/config.md` 550→600,
  `core/levels.md` 1200→1400, `core/pure-zone.md` 1600→1650, `core/types-and-constants.md` 550→700.
- "Levels" says that a route's handler is no kind of its own: it is the entry of a unit with no UI, or a part of
  it in the entry's file or the logic folder, and "Imports" gives it that entry's import list. "Tasks" says what it
  does: it turns the request into the task's arguments, calls the task, and turns its result or its error into the
  answer, and it may check the request by a schema; an order of business steps in it — two or more tasks joined by
  conditions on the data, a store reached directly, I/O — is a violation, with a server example of each. "Stateful
  logic in React is a hook" says that a state update during render that resets state when an input changes is
  allowed, with the advice to keep the value together with the input it was chosen for, while one that follows a
  value to call a task breaks "Tasks". The reviewer checks a route's handler as that entry and reports no
  render-phase reset. Word budgets raised to fit: the reviewer agent 1600→1650, `core/levels.md` 1400→1450,
  `core/tasks.md` 1450→1650, `stack/react/stateful-logic-and-functions.md` 700→850.

## [0.3.2] — 2026-11-26

### Changed

- Wording left unclear after 0.3.1 is tidied, and no rule changes: "Stateful logic and plain functions" says that
  a task does not subscribe and may read again, without "the limit"; "Tasks" says that a task may import the
  framework that takes requests as it imports its database client, and links to "One thing per file" for the file
  of a function a task is split into.
- "Pure zone" no longer says that generic I/O lives only in the pure zone, which disagreed with "Imports" since
  0.3.1: generic I/O lives in the pure zone of its app, or in the shared package when two or more apps use it, and
  only a task and other generic I/O call it in both places. The reviewer no longer has a reason to report a generic
  request function two apps share for lying in the shared package.
- "Tasks" says how a middleware fits "leave to the caller what follows": its caller is the framework's chain of
  handlers, so the refusal it answers with and passing the request on are its result, and what follows — the
  route's handler — stays with the chain. The reviewer no longer has a reason to report a middleware that refuses
  a request or passes it on.

## [0.3.1] — 2026-11-25

### Changed

- The rules are shorter and say the same: a check stated in two rule files stays in one, and the other links to it
  — when an effect or stateful logic may call a task is in "Tasks" only, what a plain function may import in
  "Imports" only, who may import a file of a logic folder in "Imports" only. "Imports" no longer adds "never …" where
  its closed lists already forbid the import. An example case is shown once. The core `README.md` is an index of the
  rules, not a copy of each **Rule.** paragraph. Word budgets lowered to fit: the reviewer agent 1600→1400, the
  core `README.md` 850→300, `core/pure-zone.md` 1450→1400, `core/stateful-logic-and-functions.md` 1700→1650, the
  React `stateful-logic-and-functions.md` 750→700. `docs/rule-format.md` says how rules are kept short.
- The reviewer agent is shorter: it resolves the config by `SKILL.md` instead of repeating the list of its values,
  and no longer has a "No rules yet" report — the core always has rules.
- "Tasks" and "Stateful logic and plain functions" say that a task may read and change a store at any moment it
  runs, after its own `await` too — the limit is against a subscription, not against a second read. A Good example
  shows a task that checks the store again before it writes the answer.
- "View and Presenter" says what the child-unit check limits — what a parent passes to a child unit of its own. A
  component of the ui-kit or a components folder may get any value or handler; a unit of a components folder may
  also read a store and call a task in its own Presenter, a ui-kit component may not.
- Three places where the reviewer had to judge are settled. A function a task is split into is a file of its own, a
  part of the task. The number of store actions a handler calls, or of stores, does not make it a task: changes of
  UI state stay in the handler or a plain function. A type goes the way the code does: a logic file that needs a
  part of the props type declares and exports it, and the Presenter imports it from there — in the types file when
  several logic files need it; a logic file that imports from its own View or Presenter, a type too, is a violation.
- "View and Presenter": a View may pick one child of several from its own literal table by a ready key, as it picks
  a style row. A ready key compared to a literal is a violation — a two-way choice goes by a ready flag, one of
  three or more by the table. The type of a key the Presenter returns lives in the Presenter, and the View imports
  it. The React rule shows the table of components in a Good example; its word budget is raised 1050→1100 for it.
- A store file may export its own readings — on Zustand, read hooks and selectors — when a reading means the same
  to every user, such as "is a user signed in"; a Presenter or stateful logic calls them as it calls the store. The
  core and the Zustand rule now say the same. A computation for one user in a store file stays a violation, and the
  Zustand rule shows both cases; its word budget is raised 700→750 for them.
- "Tasks": in an app with no UI the framework that takes its requests is not the UI framework — a task may import
  it, as its database client. A middleware is a task: one that two route units share lies in the app's tasks folder
  ("Placement by users"), and the one-user middleware in the example of "Levels" lies in its unit's tasks folder.
- The file the app starts from may call, on start, a task of the root unit's tasks folder — a check or a setup the
  app needs before it runs, such as a server that stops when its config is wrong. "Levels" says it and shows it,
  "Imports" lists that task among the start file's targets, and "Tasks" lists the app's start among a task's
  callers; the word budget of `core/tasks.md` is raised 1400→1450 for it.
- The shared package (`shared` in the config) may hold, next to types, the runtime code two or more apps use and
  that imports no app: plain functions on its types, constants, schemas, and code that would lie in a pure zone,
  generic I/O included. A store, a task, stateful logic, a component and code only one app uses are violations
  there. Its files are checked as their kind, and only a task calls its generic I/O. The session-start hook, the
  skill and the reviewer no longer call it types-only. The word budget of `core/imports.md` is raised 1550→1600
  for the new target, its violations and the two example cases.
- The `architecture-reviewer` agent gets the diff before it reads the rules: when no changed file lies inside an
  app or the shared package it says so at once and reads no rule file, and it reads only the stacks of the apps
  that hold a changed file. The skill says a caller may skip the reviewer only for such a diff.
- The reviewer reports a placement under Warnings, not as a finding, when the caller names a second user that a
  later commit of the same task adds — the file and its unit — and that user would make the placement right; the
  warning names the planned user. A user planned for another task does not count, and the placement rules do not
  change: code is placed by today's users.
- "Types and constants" links to "View and Presenter" for where a props type, its parts and a key type live
  instead of repeating it, and the example of "Imports" no longer says a plain function reads a store "once".

## [0.3.0] — 2026-11-22

### Added

- Advice in "Tasks", not a check: data that only the calling unit shows — the loaded list, its loading flag, its
  error — is returned by the task and kept in the Presenter, and a store is for state several units need, a small
  store of UI state shared by a few units included. A Good example shows a Presenter that keeps the loading, the
  result and the error of its own task with no store. The "Why" of "Imports" gives the reason for the direction:
  code that changes often imports code that changes less often. The "Why" of "Tasks" and "View and Presenter" says
  the caller sets the interface, so what is behind it can change without the caller.
- A check in "View and Presenter": a child unit reads the store and calls the task in its own Presenter. A Presenter
  that hands a child unit a value read from a store or computed from one, or a handler that only calls a task, is a
  violation. Props carry the item a list repeats the child for — whole, its id or a ready row — and options of the
  look; a component of the ui-kit or of a components folder takes all as props. What several units read is a store,
  in the shape they read it. "Imports" no longer says "data comes down through props" and points here instead.
- "View and Presenter" and its React form say that a plain read of a prop's field is not a computation: a Presenter
  that only returns its props or reads their fields (`{ show, name: show.name }`) is a pass-through Presenter.

### Changed

- The rules no longer say how a task reports a failure: a task may throw it or return it, and the reviewer reports
  neither. The check "catching an error only to return it as a value is a violation" and its React form
  (`return { error }`) are gone. What stays: an optimistic update and its rollback are one task, and a failure shown
  by units that did not call the task is written to a store — such a task need not also report it to its caller.
- A plain function that only the UI side uses — a Presenter, stateful logic, other such plain functions — may call
  a task the way a Presenter does: await it and decide what the screen shows, such as a toast, its Undo and an error
  toast. A plain function that a task calls still may not call a task, and a task still knows nothing of the UI. In
  "Entry folders", a part that calls a task and decides what the screen shows is not a step of the business action
  and keeps its kind. "Imports" lets such a plain function import tasks. Passing the task's call as a callback
  (`goHome(() => clearSearch())`) is still allowed, no longer required.
- A View may read a row of its own literal style table by a ready key from its Presenter (`STYLES[p.size]`): a
  style lookup, like a theme value, not a value picked by a condition. The key's default and a key chosen by a
  condition stay in the Presenter. "View and Presenter in React" shows the table, checked with
  `satisfies Record<Variant, CSSProperties>`.
- A reference to an element that only one inline handler uses, to move the focus (a `useRef` of an input that the
  clear handler focuses again), forms no group of state in the two-concerns test of "Stateful logic and plain
  functions", so a Presenter that keeps it next to a debounced search gets no warning of two groups.
- A View may read a text from the app's resources by a literal key, with ready values from its Presenter as
  parameters: a text by key is markup, like a style by name. Plural forms and formats declared in the resource may
  take a ready raw value. A key built from data, a computation in the parameters, a text chosen by a condition and
  reading or changing the language stay violations. "View and Presenter in React" allows `t` of a translation hook
  and `<Trans>` in a component, only as text, and `usePresenter.ts` may call `t` for a text that depends on data.

## [0.2.8] — 2026-11-21

### Added

- Word budgets for the rule files, the skill and the reviewer agent in `test/word-budgets.json`: `node --test`
  fails when a file is over its budget, a rule lacks a section of the template, or a **Rule.** is longer than two
  sentences. `docs/rule-format.md` says how a budget is kept and raised.

### Changed

- The default ui-kit folder (`folders.uiKit`) is `lib/ui-kit`, not `lib/components`: the name says "ui-kit", and an
  import from it no longer reads as the app's shared components or a level's `_components` folder. With `lib` set,
  the default ui-kit is `<lib>/ui-kit`. A project that relies on the default sets `"uiKit": "lib/components"` in
  `folders` to keep its folder, or renames the folder to `lib/ui-kit`.
- The skill describes each config key in one or two sentences — what it names and its default. What happens to a
  wrong value (an unknown stack name, an ignored path, a wrong type, a file that is not valid JSON, `apps` with no
  usable app) moved to one reference file, `references/config.md`. The handling itself is unchanged.
- The rule files are shorter and follow the rule format: each **Rule.** is one or two sentences, "How to check"
  holds only checks, and a statement lives in one file that the others link to; what the rules require is
  unchanged. `core/levels.md` is split into rules of one idea each: `levels.md` (the shape of a level),
  `placement.md` (placement by users), `app-folders.md` (the app's tasks and stores folders), `entry-folders.md`
  (entry folders, store entry folders included) and `types-and-constants.md` (where a type or a constant lives).
  The React rule on derived types moved from `stack/react/levels.md` to `stack/react/types-and-constants.md`. The
  `architecture-reviewer` agent refers to the rule files instead of restating them, and `core/README.md` lists
  every core rule with its Rule sentence.

## [0.2.7] — 2026-11-19

### Changed

- A store with parts only it uses — the type of its API, its implementations — is a store entry folder in its
  stores folder, a level's or the app's, with the rules of any entry folder. Its implementations are parts, not
  stores of their own.
- On a server, a store whose API reads and writes its own database through the database's client is allowed: it is
  the store's own data, not a business action. A store may have several implementations behind one API, picked by
  the environment.
- A root level may hold one start file per runtime the app runs in — a server started locally and as a cloud
  function.
- A task that only one other task calls may be a part of that task's entry folder, or a task of its own in the
  tasks folder. It moves out when a second caller appears. Reading or writing a storage directly is I/O: a task.
- A level shares any store that no task of the app's tasks folder reaches, not only UI state — a server cache that
  the tasks of two of its units reach lives in the level's stores folder.
- A plain function of the UI side may run a callback inside a screen transition; the Presenter passes a task's call
  (`goHome(() => clearSearch())`). Redoing the task's store changes in the plain function is a violation.
- A task that writes its own failure to a store where the UI reads it need not rethrow, with or without a rollback.
- A store may keep the handle that cancels an ongoing call next to its status; only tasks use it.
- A types or constants file inside an entry folder of a logic folder, used only there, is a part, not a violation.

## [0.2.6] — 2026-11-19

### Changed

- A task's argument may come from a store's data. Only a condition on the app's data before the call — a Presenter
  that reads it to decide whether to call the task — is a violation. Passing what the event was about — the id of
  the clicked item, the typed text, the chosen value — is fine, wherever the caller got it: `toggleFavorite(show.id)`
  for an item of a list read from a store is no longer reported. Advice, not checked: a value the task can read from
  a store itself and that the event does not choose — the current page, the active filters — the task reads.
- An entry folder for a task is optional in every tasks folder, a unit's `_logic/_tasks/` as the app's `tasks/`: a
  task and the plain functions only it uses may lie flat there, or in an entry folder named as the task. An entry
  folder that is used keeps its rules: only its entry is imported from outside, and one that holds only its entry is
  a file. Stateful logic and plain functions of the logic folder outside the tasks folder still need an entry
  folder for their parts.

## [0.2.5] — 2026-11-19

### Added

- The config keys `tasks` and `stores` set the app's tasks folder and stores folder, relative to the project root,
  as `lib` is — per app in `apps`, or at the top level for one app. By default they lie next to the pure zone: next
  to the folder `lib` names (`src/tasks/`, `src/stores/` with `"lib": "src/lib"`), or, without `lib`, at the root
  level (`<root>/tasks`, `<root>/stores`). They are not `folders.tasks` and `folders.stores`, which name folders
  inside a level. A value that is absolute or has `..`, one that holds the root level, one inside the pure zone, one
  inside the root level other than directly under it, and one that is the same folder as the other key or as the
  root level's stores folder are ignored, and you are told. The SessionStart hook prints both folders.

### Changed

- **Breaking:** a level's logic folder holds only its own unit's code — the Presenter, its stateful logic, its plain
  functions and the tasks only this unit calls — and only the unit's entry and the files of that folder import from
  it. An import from another unit's logic folder, an ancestor's included, is a violation, checked by the path alone.
  A level shares with its units only components, stores with UI state, and a types file and a constants file, which
  now lie at the level root, not in the logic folder; there is no place at a level for shared logic, and behaviour
  two units need is a component that holds it. Tasks with users in two or more units, and the plain functions on
  the app's data that they or several units use, go to the app's tasks folder; the stores those tasks reach go to
  the app's stores folder. Imports go one way: levels → the app's tasks folder → the app's stores folder → the pure
  zone; the app's folders import nothing from a level. Folders by topic are allowed in them, and an entry folder for
  a task is allowed there, not required. A task is never a part of another task any more: tasks call each other
  freely. The root level has no exception for shared code left. To update: move each task two or more units call
  to the app's tasks folder, with the stores it reaches to the app's stores folder; move types and constants files
  from the logic folders to the level roots; replace every import from a parent's or an ancestor's logic folder —
  by a task or a plain function in the app's tasks folder, a type or a constant at a level root, or a component that
  holds the behaviour; take a task out of another task's entry folder and put it next to it.
- **Breaking:** an event calls the task. A task is called from an event handler — of a Presenter, of stateful logic,
  of the entry of a unit with no UI — or from another task; an effect calls it only on start or mount. An effect, a
  hook or other stateful logic that watches state, props or a store and calls a task when they change is a
  violation, a generic "request follows its params" hook included: the handler that changed the data calls the task.
  The steps and the conditions around the app's data belong to the task — "go to the next page" reads the page and
  the page count and returns when there is none — and a Presenter that checks them before the call is a violation.
  A delay before the call is a plain function around it (a debounce made once), not stateful logic that follows a
  value; `lib/debounce/` is a pure function in the examples. The state of a call may stay in the caller, or the task
  may write it to a store when units that did not call it show it; no check chooses. A task that rolls back its
  change and writes the error to a store need not rethrow. New examples: an optimistic update with its rollback in
  one task, and the note that the rollback undoes the task's own change, not a snapshot. React: `useEffect` calls a
  task only with an empty dependency list; Zustand: a task may write its status with `setState`. To update: move
  each task call out of effects with dependencies into the handlers that change the data, move the conditions on
  the app's data from Presenters into tasks, and wrap delayed calls in a debounce made once.

## [0.2.4] — 2026-11-18

### Added

- The config key `lib` sets the pure zone apart from the root level: a folder relative to the project root, as
  `root` is — per app in `apps`, or at the top level for one app — for example
  `{"root": "src/App", "lib": "src/lib"}`. The pure zone then lies outside every level, with the ui-kit inside it
  (`folders.uiKit`, default `lib/components`, becomes `<lib>/components`), and the root level holds only the app's
  code: a lib folder there is an ordinary folder at a level root. Pure code still imports nothing of the app, now
  also not the app's code outside the root level, such as the file the app starts from. A value inside the root
  level other than the default place, one that holds the root level, and an absolute path or one with `..` are
  ignored, and you are told. The SessionStart hook prints the resolved pure zone, and the reviewer checks the
  files of a pure zone set apart by the rules of its app. Without the key nothing changes.

### Changed

- Five small cases the rules left open are settled as allowed, and the reviewer no longer reports them. The file
  the app starts from runs the entry and may wrap it in what the app mounts around it — in React `StrictMode` and
  providers; a unit only it uses for that is a child unit of the root level. A type that is part of a props type —
  an icon name, a variant — is declared with it and passed on by the View, like the props type, not moved to a
  types file; the pure zone has no types file, and a type a pure-zone module exports is imported from that module.
  A View without a Presenter that passes all its props on to one child may declare its props type as an alias of
  the child's; a unit with no props has no props type, not an empty one. A short handler that acts on the screen —
  prevent the default action, move the focus — may stay inline in the Presenter; it moves to a plain function when
  it grows or is reused, a judgement, not a check. An error class of the pure zone may be imported to tell an error
  apart and answer with it — by the entry of a unit with no UI, a Presenter, stateful logic, a task, a plain
  function and generic I/O. To update: nothing to change.
- Two cases left to judgement are settled. A function that subscribes to a screen event and unsubscribes within
  the same call, keeping nothing between calls — such as an async function that waits once for a resize or a
  transition end, or a timeout, and removes its listener before it resolves — is a plain function of the UI side,
  not stateful logic: "follows the screen's changes" means over time, across calls. A file that derives a type
  from another file's value or type — in TypeScript `typeof fn`, `Parameters<typeof fn>`, `ReturnType<…>` — is
  not a user of that type, so the type stays where it is declared. The React stack has a new rule file,
  `levels.md`, with the TypeScript example. To update: nothing to change; a type moved to a types file only
  because another file derived it can move back to the file that declares it.
- A test's imports are no longer checked: a test may import whatever it needs to set up, reset and check state —
  any store, task or function of the app — and the reviewer does not report them. "Nothing more than the tested
  code may import" (0.2.3) is gone. An integration test of a level going through the level's entry is now advice,
  not a violation: such a test does not break on a change inside a child unit. Where a test lives is checked as
  before. To update: nothing to change; a test the reviewer reported for an import is now fine.
- A ui-kit component is checked by meaning, not only by its imports. Plain props — strings, numbers, callbacks —
  do not make a component pure: one named after or shaped by a domain entity (an order card, not a card), one that
  holds the app's own text (a "Cart" label), and a placeholder or a part of such a component know the app and are a
  violation in the ui-kit. Generic defaults its user can replace, such as a "Close" aria label, are not the app's
  text. Such a component is app code and is placed by its users: a child unit of its one user, or a unit in the
  components folder of the lowest level that covers them all. The reviewer now reports these. To update: move each such component out
  of the ui-kit to its place in the app.
- **Breaking:** an entry of the logic folder or the tasks folder — stateful logic, a plain function or a task, not
  the Presenter — with parts only it uses is an entry folder; before, it only might be one. Its parts lying flat
  next to it are a violation the reviewer reports. Entry folders nest: a part with parts only it uses is an entry
  folder of its own inside its entry's folder, at any depth, by the same rules — "an entry folder holds no folder
  but its tests" is gone. A part used from outside its own folder moves out to the nearest folder that covers all
  its users. To update: for each entry whose parts lie flat next to it, make the entry folder and move the parts
  into it; do the same inside it for each part with parts of its own; fix the imports to go through each folder's
  entry.
- **Breaking:** a folder in the lib folder named by the kind of code — `hooks/`, `helpers/`, `utils/`,
  `functions/`, `services/` and the like — is a violation the reviewer reports, as a tasks folder there already is.
  The lib folder's folders are named by what their code is about (`lib/http/`, `lib/dates/`, `lib/pagination/`):
  a kind says how the code is written, not what it does, and a folder named by kind grows into a drawer of
  unrelated code. "A name by kind is a name by content too" is gone. The ui-kit (default `lib/components/`) and
  errors, the theme, icons and styles stay as they are. To update: move each piece of a `lib/hooks/`,
  `lib/helpers/` or `lib/utils/` folder to a folder named by what it is about (a debounce to `lib/debounce/`, a
  date formatter to `lib/dates/`), and fix the imports.

## [0.2.3] — 2026-11-17

### Changed

- **Breaking:** the default service folder names start with `_`: `_logic`, `_tasks`, `_stores` and `_components`
  (`lib` and the ui-kit, `lib/components`, stay). A service folder now stands apart from the unit folders at a
  glance and sorts above them. A project that keeps the old names sets them in `folders`:
  `{"folders": {"logic": "logic", "tasks": "tasks", "stores": "stores", "components": "components"}}`.
- The rules name a service folder by its role — the logic folder, the tasks folder, the stores folder, the
  components folder — and give the default only in parentheses and in the examples, so they read right with
  custom names; the React and Zustand rules named the default folders as if they were fixed.
- The ui-kit's name (`folders.uiKit`) is set on its own and does not follow `folders.components`: the ui-kit is
  part of the pure zone, not a level's shared components folder.
- Any entry of the logic folder — stateful logic, a plain function or a task — with parts only it uses may be an
  entry folder named as its entry file: the entry, its parts and their tests. Others import only the entry; a part
  used from outside the folder is a violation and moves out next to it. The parts decide, not the line count: a task
  folder no longer depends on the file limit, and a task used only by another task always lives in its folder.
  The logic folder is no longer flat apart from the tasks folder, and an entry folder is not a unit or a level.
- **Breaking:** a task is defined by meaning: a business action, or a step of one, that would stay the same action
  in another UI or in another app on another UI framework (log out, place an order, clear the cart). The store
  test — a function that reads or changes a store once is a task — is gone. The helper kind is replaced by the
  plain function: non-UI code with no business logic that is neither a task nor stateful logic. It may be pure or
  reach a store through its own API (in Zustand, `getState()` / `setState()`), never subscribes, does no I/O and
  calls no task and no stateful logic. Its place follows its users: one used only by tasks lives in the tasks
  folder; one used by a Presenter or stateful logic lives in the logic folder. A plain function a task calls has
  nothing from the UI; one only the UI side uses may act on the screen and use the UI framework's API that is not
  a hook (in React, `flushSync`). The one-way order is View → Presenter → stateful logic → tasks → plain functions.
  A Presenter may hand a change of UI state, such as which screen is shown, to a plain function. The rule
  "Stateful logic and helpers" is now "Stateful logic and plain functions" (`stateful-logic-and-functions.md`, in
  the core and in the React and Zustand stacks). To update: a function that only changes UI state in a store moves
  out of the tasks folder into the logic folder; a plain function used only by tasks moves into the tasks folder;
  a plain function a task calls stops acting on the screen.
- A test imports only what the code it tests may import. An integration test of a level goes through the level's
  entry; a test that imports the inside of a child unit is a violation, as it is for code.

## [0.2.2] — 2026-11-16

### Added

- The config key `folders.stores` (default `stores`): the name of a level's stores folder.

### Changed

- A unit is a folder with an entry file named as the folder: the View in an app with a UI, and in an app with no
  UI the file that gives the unit to its users, such as the file that builds a server's routes. An app with no UI
  now has levels, checked by the same rules; the View and Presenter rule covers UI units only, and Imports lists
  what such an entry may import.
- The root level holds the file that builds the app and the file the app starts from at its root; neither is a
  violation.
- **Breaking:** a level keeps all its non-UI code in its `logic/` folder — its own unit's and the code its units
  share: stateful logic, helpers, tasks (in `logic/tasks/`), types and constants. The shared `hooks/`, `helpers/`
  and `tasks/` folders of a level and the `types` and `constants` files at its root are gone; a level root holds
  only the entry, `logic/`, `components/` and the child units. Code lives in the `logic/` of the lowest level that
  covers all its users, and a file there used by only one child unit belongs in that child's `logic/`. A unit may
  import from the `logic/` of its own level and of any level above, except that level's Presenter. The config keys
  `folders.hooks` and `folders.helpers` are removed: drop them from your config, or the session-start hook names
  them as unknown keys. `folders.tasks` now names the tasks folder inside `logic/`.
- **Breaking:** a store is a kind of its own, no longer stateful logic: data that lives longer than one call and is
  shared by the code that reads it, on a client or a server — a cache or an in-memory table on a server is a store.
  A store file holds the data and its own API, nothing else. It lives in the level's `stores/` folder, at the lowest
  level that covers all its users, never in `logic/`: move a store kept in `logic/` there. Only a task, through the
  store's API, and on a client a Presenter or stateful logic reach a store. In Zustand, a store made by `create`
  lives in `stores/` and holds its state and actions only.
- **Breaking:** generic I/O — code that does I/O, such as a request or a storage access, and knows nothing of the
  app — is a kind of its own that lives only in the pure zone: neither a task nor a helper. Only a task, and other
  generic I/O, calls or imports it; a Presenter, stateful logic, a helper, a View, a store or the entry of a unit
  with no UI that calls it is a violation. A task that calls it is still the step that reaches the server, and code
  in the app that does I/O is still a task. Folders inside `lib/` are named by what they hold (`lib/http/`,
  `lib/errors/`, `lib/theme/`), and a tasks folder in `lib/` is now a violation, since the pure zone has no
  business logic: move generic I/O from `lib/tasks/` to a folder named by its content, and app tasks to the app.

## [0.2.1] — 2026-11-16

### Fixed

- "Tasks" no longer says that stateful logic may navigate after a task: the Presenter navigates, as the rest of the
  rules say.
- In React, a `use…` function that calls no hook moves to where its kind belongs: a task if it reaches a store or
  the server, a helper otherwise — not always to helpers.
- A config whose `apps` has no usable app — empty, not an object, or every app without `root` — is one app with
  the top-level `root` and `stack`: the skill, which the reviewer reads, now says so, as the session-start hook
  already did.
  The hook's config problems line now also fits a skipped app.
- The architecture-reviewer counts the lines of every added or changed file as a whole against `maxFileLines`,
  so a small edit to a file already over the limit is no longer missed.
- The Good example in "Imports" no longer has a View call a task: every caller of a task is a Presenter or another
  task that imports it. Its stateful logic now imports the store it uses, and its shared component has two users.
- "One thing per file" now exempts a file written by a tool from the file limit in its rule as well, not only in
  How to check.

## [0.2.0] — 2026-11-16

### Added

- Tasks, a third kind of non-UI code next to stateful logic and helpers: a user action as a plain function named
  with a verb, with nothing from the UI framework, that reaches stores through their own API and throws on
  failure. The Presenter awaits it, keeps loading and error, and navigates. Shared tasks go to the tasks folder,
  configured by the new key `folders.tasks` (default `tasks`). In Zustand, a task may use `getState()` and
  `setState()`; a View and a helper still may not.
- A unit's own logic — the Presenter, its stateful logic, helpers and `tasks/` — lives in a `logic/` folder next to
  its View, flat apart from `tasks/`; the level's shared folders stay at the level root. The folder name is set by
  the new key `folders.logic` (default `logic`). In React, `usePresenter.ts` moves to `logic/`.
- A repository with several apps: the config declares `apps`, each with its own `root` and `stack`, and a shared
  types package `shared`. Each app is checked on its own, by the core and its own stacks; an app never imports from
  another app; the shared package holds types only and imports no app. A config without `apps` works as before.
  The session-start hook prints every app, and the architecture-reviewer checks each file by the rules of its app.
- A warning in "View and Presenter": a Presenter whose own state and lifecycle form two or more groups by the
  two-concerns test should move them out as stateful logic and only join it; a Presenter with one group stays
  whole.

### Changed

- Imports between kinds of code go one way: View → Presenter → stateful logic → tasks → helpers; a task may also
  import a store.
- A View takes components from shared folders and from the ui-kit only, no longer from anywhere in the pure zone.
- A file in a shared folder whose one user is itself a file of a shared folder is a part of that user: a task
  becomes a folder with its parts; stateful logic or a helper sits next to its user in the same shared folder.
- The types file and the constants file of a level hold what two or more files of the level use — of one unit or
  of several — not only what two or more units share. A type or a constant used by several files of one unit, and
  by no other unit, lives there, not in `logic/`.
- The file limit `maxFileLines` defaults to 120 lines, and a longer file is a violation, not a warning. A file
  written by a tool is not checked against it; a type declaration file written by hand is.
- A function that acts on the screen — focus, selection, a screen transition — and keeps nothing between calls is
  a helper; a task never calls it.
- A test file is not checked against the file limit: its cases are read one at a time, and a split by case would
  spread the tests of one thing over several files.

## [0.1.3] — 2026-11-09

### Changed

- A level's own unit counts as one of its units for the shared folders, the types file and the constants file:
  code used by the own unit and by one child unit goes to the level and the child imports it from there.
- The two-concerns test of stateful logic groups state and lifecycle, not results: a value computed only from the
  input, memoized or not, forms no group of its own.

## [0.1.2] — 2026-11-09

### Changed

- The rules version in use is named: the SessionStart hook prints the plugin version and its rules folder, and the
  architecture-reviewer agent names the version and folder it read. The reviewer stays on the session's version,
  as the skill does, and warns when a newer version is installed and the session must be restarted.
- Choosing a value by a condition in a View — a fallback, a default, an optional read, turning `null` into
  `undefined` — is a computation and belongs to the Presenter; choosing markup by a ready flag stays allowed.
- A new pattern in "View and Presenter": a Presenter may return a child's props as one ready value, or nothing when
  the child is hidden, and the View passes it on whole. It is a pattern, not a check.

## [0.1.1] — 2026-11-09

### Changed

- Rule gaps found in the first real use are closed: `usePresenter` is exempt from the `use` prefix rule; a View
  may read styles from the design system (in React, styling hooks), and a computed constant anywhere in a View
  file is a computation; one concern per piece of stateful logic; the design-system theme belongs to the pure
  zone, and a dependency by key counts as an import; tests are not part of the level shape and may import the
  code they test; a recommendation on relative paths and the path alias; an example of a View that only chooses
  a screen. Each decision is logged in `docs/questions.md`.

## [0.1.0] — 2026-11-09

### Added

- The principle behind every rule, in the skill: changing code that exists matters more than adding new code;
  when two ways both work, pick the one that is easier to change later.
- Core rule "View and Presenter": markup in the View, all logic in the Presenter; with its React side —
  `MyComponent.tsx` and the `usePresenter` hook.
- Core rule "Levels and placement": every code folder has the same shape — its unit, children, shared folders —
  and code lives at the lowest level that covers all its users.
- Core rule "Stateful logic and helpers": stateful logic uses state, lifecycle or a store, a helper is a plain
  function; with its React side — stateful logic is a hook, and the `use` prefix goes only on functions that call
  hooks.
- Core rule "Pure zone": code that knows nothing of the app lives in `lib/` and the ui-kit at the root level and
  imports nothing from the app.
- Core rule "One thing per file": one View, Presenter, stateful logic or helper per file; a file longer than
  `maxFileLines` gets a warning, not a finding.
- Core rule "Imports": import only along the structure — own children through their entry, shared folders of the
  own level and above, the pure zone; between kinds of code, View → Presenter → stateful logic → helpers. With
  its Zustand side: a store is used only from a Presenter or stateful logic.
- The project config `.claude/simple-architecture/config.json`: the stack, the root level, folder names and the
  file size limit, all with defaults. The SessionStart hook and the architecture-reviewer agent read it.
- The architecture-reviewer agent reports warnings — signals to look at, such as a long file — apart from
  findings.

### Changed

- Each stack is a folder with one file per rule, named as the core rule it carries out: `stack/react/`,
  `stack/zustand/`.

### Removed

- The `Simple Architecture stack:` line in `CLAUDE.md`: the stack is set in the config now.
- The empty Chakra UI stack file.

## [0.0.0] — 2026-11-08

### Added

- The rule template and the way a rule is added: `docs/rule-format.md`.
- The questions log: `docs/questions.md`.
- The `simple-architecture` skill with its layout: core rules and stack files for React, Zustand and Chakra UI,
  all stubs with no rules yet.
- The stack line a project puts in its `CLAUDE.md`: `Simple Architecture stack: react, zustand, chakra`.
- The architecture-reviewer agent: a read-only reviewer that checks a diff against the core and the declared
  stack rules and reports each finding with the rule it breaks.
- A SessionStart hook that tells the agent whether the project follows Simple Architecture, which stack it
  declares, and to read the skill before writing code; projects without a stack line are told how to declare one.
- CI that runs `claude plugin validate . --strict` on every push to `main` and every pull request.
