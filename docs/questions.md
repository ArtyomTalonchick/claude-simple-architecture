# Questions

Questions that come up while turning architecture ideas into rules for AI. Writing a rule down often shows a gap:
a case the idea does not cover, two rules that pull in different directions, or a word that means different
things. Each such gap is logged here — the log is a result of its own.

## Format

Add new questions at the end. Number them in order; a number is never reused.

```markdown
## Q<N>. <Short question>

**Question.** The question in one or two sentences.

**Context.** Where it came up: the rule or the issue (#N), and why it matters.

**Status.** open | answered | dropped

**Answer.** The answer and where it went (a rule, a change to a rule, nothing). Empty while open; for a dropped
question, why it was dropped.
```

## Log

## Q1. Is a Presenter with no hook call a violation of the `use` prefix rule?

**Question.** A `usePresenter` that only computes from its props calls no hook. Does "Stateful logic in React is a hook" make it a violation?

**Context.** Found by the architecture-reviewer in the first real use of the plugin (#13); the React rules for the Presenter and for hooks pulled in different directions.

**Status.** answered

**Answer.** No: `usePresenter` is a hook by convention, whether or not it calls one. Written into "Stateful logic in React is a hook".

## Q2. Where does the design-system theme live, and does a dependency by key count?

**Question.** Ui-kit components looked up styles by key in a theme under the app root, and used an icon sprite outside the root. Is that an app dependency of the pure zone?

**Context.** Found by the architecture-reviewer in the first real use of the plugin (#13); the Pure zone check looked only at imports, and Levels had no place for a theme.

**Status.** answered

**Answer.** The theme is pure and lives in the lib folder. A dependency by key counts as an import of the place that registers the key. Files outside the root that are not app code (design assets) are allowed. Written into "Pure zone".

## Q3. Is a constant computed at module level in a View file allowed?

**Question.** A View file built a static list with a map and template strings outside its markup. Is that a computation in the View?

**Context.** Found by the architecture-reviewer in the first real use of the plugin (#13); the rules listed forbidden patterns only in markup.

**Status.** answered

**Answer.** No: the whole View file counts. A plain literal stays; a computed constant goes to the Presenter. Written into "View and Presenter" and its React side.

## Q4. May a View call styling hooks?

**Question.** A style recipe is read through a hook, and a View may call only its Presenter. Must styles go through the Presenter?

**Context.** Found by the architecture-reviewer in the first real use of the plugin (#13).

**Status.** answered

**Answer.** Yes, a View may read styles from the design system: styles are markup. Written into "View and Presenter"; the React side allows styling hooks that only return styles.

## Q5. Where do tests live, and what may they import?

**Question.** The rules said nothing of tests: a tests folder is not part of the level shape, and a test importing its code from one folder up looks like an import from a parent.

**Context.** Found by the architecture-reviewer in the first real use of the plugin (#13).

**Status.** answered

**Answer.** Tests live next to the code they test, are not part of the shape and do not count as users; a test may import the code it tests and what that code may import. Written into "Levels and placement" and "Imports". Later relaxed (#47): a test may import whatever it needs to set up, reset and check state, and its imports are not checked.

## Q6. Relative paths or a path alias?

**Question.** Imports is written in terms of targets. Should it recommend a path style?

**Context.** Found by the architecture-reviewer in the first real use of the plugin (#13).

**Status.** answered

**Answer.** A one-line recommendation: own children and the code a test tests by a relative path, everything else through the root alias. Written into "Imports".

## Q7. Should stateful logic be split by concern?

**Question.** One piece of stateful logic held both a field and the request made with its value. Should the rules ask for two?

**Context.** Found by the architecture-reviewer in the first real use of the plugin (#13).

**Status.** answered

**Answer.** Yes: one concern per piece of stateful logic, joined in the Presenter. Written into "Stateful logic and helpers".

## Q8. Must a component always have a block body?

**Question.** Should components be written as `=> { return (…); }` rather than `=> (…)`, so that adding a Presenter call changes one line?

**Context.** Found by the architecture-reviewer in the first real use of the plugin (#13).

**Status.** dropped

**Answer.** A project style choice, not architecture: it belongs in the project linter, not in these rules.

## Q9. Should a View with several screens only choose between them?

**Question.** Should "one component per state or screen; the parent only chooses" be a rule?

**Context.** Found by the architecture-reviewer in the first real use of the plugin (#13).

**Status.** answered

**Answer.** An example, not a rule: the rules already allow it. Added as a second Good example to "View and Presenter".

## Q10. Is choosing a value by a condition in a View a computation?

**Question.** A View passed `src={image ?? undefined}`: it only turns `null` into the `undefined` a prop expects.
The rule forbids computations in a View but did not name a fallback, a default or an optional read.

**Context.** Found by the architecture-reviewer in a project that follows the plugin (#16); it called the case
borderline, so the same line could be judged two ways.

**Status.** answered

**Answer.** Yes: a fallback, a default, a value picked by a condition, an optional read and turning one kind of
"no value" into another are computations, and the Presenter returns the ready value. Choosing markup by a ready
flag stays allowed. Written into "View and Presenter"; the React side names `??`, `||`, `?:` on values and `?.`.

## Q11. Should a Presenter return a child's props as one value?

**Question.** A Presenter returned separate values (`hasPagination`, `page`, `total`, `changePage`) and the View
put them back together into a child's props. Should the Presenter return the child's props ready instead?

**Context.** Found in a project that follows the plugin (#15); "View and Presenter" said nothing about a child's
props.

**Status.** answered

**Answer.** A pattern, not a check: a Presenter may return a child's props as one ready value, typed by the child's
props type, or nothing when the child is hidden, and the View passes it on whole. A View that passes separate ready
values is not reported: that is not a computation. Written into "View and Presenter" with a React example; the
type-only import of the props type was already allowed by "Imports".

## Q12. Does a level's own unit count as a unit for its shared files?

**Question.** Shared folders, the types file and the constants file of a level are for code used by "two or more
units of this level". Does the level's own unit count as one of them, next to a child unit?

**Context.** Found in a project that follows the plugin (#17): a type used by a helper of the parent's own unit and
by one child unit. The reviewer accepted it in the parent's types file, but the other reading left the type with no
valid place.

**Status.** answered

**Answer.** Yes: the own unit counts. Code used by the own unit and by one child unit goes to a shared folder, the
types file or the constants file of the level, and the child imports it from there as code of a level above. The
same holds for all shared files of a level, not only types. Written into "Levels and placement" with an example.

## Q13. Does a derived value form a group of its own in the two-concerns test?

**Question.** The test calls stateful logic two concerns when "its state and results fall into two groups". A
filter returned options computed only from its input, the selected option and the filtered list; the options do not
read the selection. Are they a second group?

**Context.** Found in a project that follows the plugin (#18); the reviewer passed the filter as one concern but
noted that one could argue otherwise.

**Status.** answered

**Answer.** No: the groups are formed by state and lifecycle, not by results. A value computed only from the input,
memoized or not, has no state of its own and stays with the state it is returned next to. A value with state or
lifecycle of its own, such as a request, can form a second group. Written into "Stateful logic and helpers" with an
example.

## Q14. How can a level's folder show what is the own unit's, what is shared and what is a child?

**Question.** A level's folder mixes three kinds of entries: the own unit (View, Presenter, its stateful logic and
helpers), the level's shared code (shared folders, types and constants files) and the child units. They look the
same, so a large level is hard to read, and a child importing `../types` looks like a child importing from its
parent, though the rules allow it. Should the shape of a level make the three kinds visible?

**Context.** Found in a project that follows the plugin: one level held 9 own-unit files, another 6 files next to 7
child unit folders. The idea comes from Next.js App Router: a `(group)/` folder organises files and adds no route
segment. Options discussed, none agreed:

- `(children)/` — a fixed group that holds every child unit of the level, whenever there is one. Not a level of its
  own. Child units are not grouped by meaning: a free split would differ from one author to the next.
- Groups for stateful logic, by a fixed test: stateful logic with helpers that only it uses goes, with them and their
  tests, into a group named after it without `use` (`useOrderFilters` → `(orderFilters)/`). No private helpers — no
  group. The Presenter is not grouped: its own helpers stay loose. Rejected: one fixed `(logic)/` group (it only moves
  the crowd) and free groups by meaning (not checkable).
- `(children)/index.ts` — re-exports only the children's entries (the View and its props type), so a View imports
  all its children from `./(children)`. Rejected: an `index` file in every unit (more files, not fewer) and in logic
  groups (saves one word). Path aliases do not help: they are fixed prefixes and cannot drop a `(children)` segment.
- `(shared)/` — a fixed group for the level's shared code: shared folders, types and constants files. Then a
  descendant may import from an ancestor only what lies in its `(shared)/`; anything loose at an ancestor is that
  ancestor's own unit. The import check becomes a check of the path.
- A sub-option: inside `(shared)/` drop the folders by kind (`components/`, `hooks/`, `helpers/`) and tell the kind
  by name. It removes config keys and raises the question of `lib/`; to be settled separately.

The cost of the groups: one more folder segment per level, longer import paths, and `(children)/` holding a single
child. The leaning was `(shared)/` + `(children)/` + `(children)/index.ts` + logic groups by the fixed test, as one
rule for the shape of a level, changing "Levels and placement" and "Imports".

**Status.** open

**Answer.** Partly: the own unit's logic goes to a `logic/` folder next to its View (Q19). The child units and the
level's shared code stay as they were; whether they get groups of their own is still open.

## Q15. Is a file over the line limit a violation, and which files does the limit cover?

**Question.** A file longer than `maxFileLines` only got a warning, which is easy to wave away, so files kept
growing past it. Should it be a violation, and does the limit cover files nobody writes by hand?

**Context.** #26: the default of 150 lines is more than fits on a screen with room to read it, and a warning did not
stop the growth.

**Status.** answered

**Answer.** Yes: the default is 120 lines and a longer file is a violation; the value stays configurable. A file
written by a tool is not checked, since nobody edits it by hand; a type declaration file written by hand is. Written
into "One thing per file". Test files are settled separately (Q16).

## Q16. Does the file limit apply to test files?

**Question.** A test file of one hook grows by one scenario per bug fix and passes the limit, though splitting it by
scenario would spread the tests of one hook over several files. Is a test file checked against `maxFileLines`?

**Context.** #20, found by the architecture-reviewer in a project that follows the plugin. "Levels and placement"
already says tests are not part of the shape, while "One thing per file" named no exception.

**Status.** answered

**Answer.** No: a test file is not checked against the limit. Its cases are independent and read one at a time, and
a split by case makes the tests of one thing harder to find. A separate limit for tests was rejected as one more
number with no ground, and a rule for how to split a test file as a constraint nobody asked for. Written into "One
thing per file".

## Q17. Where does business logic live, and how does it reach a store?

**Question.** The rules knew stateful logic and helpers. A user action — log in, log out, place an order — ended up
in a hook, tied to the UI framework and to a component's life, or in a helper, where touching a store is a
violation. Where does it go, and may it reach a store without a hook? Three points followed: may stateful logic
call it, how does it report an error, and where is the line between it and stateful logic that reads a store?

**Context.** #24. A user action means the same in any UI, so the code that describes it should survive a change of
the UI layer.

**Status.** answered

**Answer.** A third kind of code, the task: a plain function named with a verb, with nothing from the UI framework,
that reaches stores through their own API and may call other tasks. A Presenter or stateful logic may call it: a
hook that keeps the state of a request calls the task that makes it. A task returns its result and throws on
failure; the caller keeps the error. A task reads or changes a store once, when it is called; code that follows a
store's changes to show them is stateful logic. The Presenter keeps loading and error and navigates. Shared tasks
go to the tasks folder (`folders.tasks`, default `tasks/`). Written into a new core rule "Tasks", into "Stateful
logic and helpers", "Imports", "Levels and placement", "View and Presenter", "One thing per file", the React rule
"Tasks in React" and the Zustand rule "A store is stateful logic".

## Q18. Is a function that acts on the screen a helper?

**Question.** A function reads the focused field and resets its selection so a mobile browser redraws its caret. It
uses no state, lifecycle or store, so the rules called it a helper, yet it returns nothing and depends on the state
of the page — against the helper's «Why», which said a helper takes input and returns output.

**Context.** #21, found by the architecture-reviewer, which passed the file and noted that the rule does not
describe it. A wrapper around a screen transition is a similar case.

**Status.** answered

**Answer.** A helper, when it keeps nothing between calls: it can still be moved and tested anywhere a screen
exists. It is part of the UI, so a task never calls it; one that keeps state between calls or follows the screen's
changes is stateful logic. A kind of its own was rejected: it would differ from a helper only in who may call it.
Written into "Stateful logic and helpers" (the «Why» included), "Tasks" and the React rule "Stateful logic in React
is a hook".

## Q19. Where does a unit's own logic live?

**Question.** A unit folder held its View, Presenter, stateful logic and helpers, child units and shared folders side
by side. With tasks (Q17) and a 120-line limit (Q15), a unit easily holds a dozen files of different kinds, and the
View gets lost among them. Should the unit's own logic get a folder of its own, may that folder have subfolders,
and is its name configurable?

**Context.** #25. Q14 had rejected one fixed `(logic)/` group because it only moved the crowd; with tasks and smaller
files the crowd is now the unit's own logic, and the View is the file people look for.

**Status.** answered

**Answer.** Yes: the View stays at the unit root, and everything else of the unit's own — the Presenter, its
stateful logic, its helpers and a `tasks/` folder with its own tasks — lives in the logic folder next to it. A unit
without logic has none. The folder is flat apart from `tasks/`: kinds in subfolders would add depth to every
import for a handful of files. The level's shared folders, types and constants files stay at the level root, next
to the child units. The logic folder is inside the unit: only its View and its own files import from it. Its name
is configurable like the other folders (`folders.logic`, default `logic`). Written into "Levels and placement",
"Imports", "View and Presenter", the examples of the other core rules, and the React rule "View and Presenter in
React".

## Q20. When is a Presenter split into stateful logic it joins?

**Question.** One concern per piece of stateful logic is checked on hooks, but a Presenter may keep any amount of
state, effects and handlers of its own, so it can grow into the place where everything happens. When is it split,
how is "large" told from "a few simple jobs", and is that a violation?

**Context.** #22: a page Presenter joined two hooks and kept the screen state itself; the reviewer passed it, and
moving the screen state out was the preferred shape.

**Status.** answered

**Answer.** By the two-concerns test, not by size: a Presenter whose own state and lifecycle fall into two or more
groups should move them out as stateful logic and only join it. The stateful logic it calls, values computed from
props or from that logic, and the loading and error of a task kept by the handler that calls it do not count. One
group of its own stays. It is a warning, not a violation: which jobs are simple enough to stay is a judgement, and
a violation would make the reviewer's verdict depend on the run. The moved-out logic goes to the unit's logic
folder while the Presenter is its only user. Written into "View and Presenter".

## Q21. Where does a type shared by several files of one unit live?

**Question.** "A type used by one file lives in that file" covers one file, and the level's types file is for types
shared by two or more units. Where does a type go when several files of the same unit use it — its stateful logic,
a helper next to it and its Presenter?

**Context.** #19, found in a project that follows the plugin: the reviewer accepted such a type in the level's
types file only because that file already had other users, which judged the file, not the type.

**Status.** answered

**Answer.** In the types file or the constants file of the unit's level, as before: those files are for types and
constants used by two or more files of the level, of one unit or of several. A types file in the logic folder was
tried first and dropped: the logic folder holds only the unit's own code, and what is reused stays where it was.
The file of the main user was rejected because "main" cannot be checked and the export makes one user look like the
owner. Written into "Levels and placement".

## Q22. How does the config describe a repository with several apps and a shared types package?

**Question.** The config described one app: one `root` and one `stack`. A repository with a client, a server and a
package of types they share could not be described, so the rules either missed two of the three parts or judged
the server by the client's stack. What shape does the config take, do the folder names stay global, and may the
shared package hold more than types?

**Context.** #27.

**Status.** answered

**Answer.** An `apps` map — each app by name, with its own `root` and `stack` — next to a top-level `shared` folder.
A map gives every app a name for messages and reports; without `apps` the config works as before. `folders` and
`maxFileLines` stay global: one naming for the whole repository, with `lib` and `uiKit` relative to each app's
root. Each app is checked on its own: its levels start at its root and only its stacks apply. An app never imports
from another app; every app may import the shared package; the package imports no app and holds types only —
runtime code there, constants included, would tie the apps' builds and runtimes together. Written into "Imports",
"Levels and placement", `SKILL.md`, the session-start hook and the architecture-reviewer agent.

## Q23. May an entry folder hold the entry folders of its parts?

**Question.** An entry folder held no folder but its tests. When one of its parts has parts only it uses, do those
lie flat in the outer folder, or does the part become an entry folder of its own inside it?

**Context.** #48. Entry folders became required for an entry with parts only it uses; with no nesting, a part's own
parts would lie flat one level down, and the grouping would be lost again there.

**Status.** answered

**Answer.** A part with parts only it uses is an entry folder of its own, inside its entry's folder, at any depth.
The same rules hold at each depth: others import only an entry folder's entry, and a part used from outside its
folder moves out to the nearest folder that covers all its users. Written into "Levels and placement", "Imports",
"Tasks", "Stateful logic and plain functions" and the architecture-reviewer agent. Later changed (#170): an entry
folder is an option, and a part may lie flat beside its user (Q100).

## Q24. Where does shared UI behaviour live when it cannot be a component?

**Question.** A level shares no logic: behaviour two units need is a component that holds it. What about a function
that acts on the screen and is called from two units that have no visual element in common, so no component can
hold it?

**Context.** #56. In the project that led to the issue no such code was left once the rules were applied, so the
case was not decided. A candidate answer, if a case appears: an app-wide `logic/` folder next to `tasks/`, which may
import tasks and which tasks may not import.

**Status.** answered

**Answer.** In the app's logic folder, beside the tasks folder (#105), or in a lib module when it knows nothing of
the app. A level still shares no logic folder of its own: a function or stateful logic with users in two or more
units goes to the app's places by law 3 of the model (#112). Unlike the candidate above, the logic folder imports no
task and no store: stateful logic that runs a task takes it as an argument. Written into `references/model.md` and
the cards "The app's logic folder" and "Utils" in 0.4.0; utils became lib modules by subject in #157 (Q91).

## Q25. Where does "the latest call wins" live?

**Question.** A task is called again before its last call has ended — a search typed letter by letter, a page
switched twice. Where is the earlier call dropped or cancelled: in the task, or in generic I/O?

**Context.** #57. An event now calls the task directly, with a debounce at most around the call, so a request that
follows its params no longer cancels the old request for free.

**Status.** answered

**Answer.** In the task. It may keep the handle that cancels its ongoing call in a store, next to the call's
status, and cancel the earlier call through it when it starts a new one; only tasks use the handle (#59). Written
into "Tasks", "Stateful logic and plain functions", the Zustand note and the architecture-reviewer agent.

## Q26. Which unit loads data that several independent units need?

**Question.** Units that know nothing of each other show the same data. Does the unit that mounts them all call the
load once, or does each call the task, and the task returns early when the store says the data is loading or
loaded?

**Context.** #57. Both work, and with the status of a call in a store the second needs nothing more; the rules do not
yet say which to recommend.

**Status.** open

**Answer.**

## Q27. Are events from outside the UI handlers?

**Question.** A timer fires, a socket message arrives. Is the code that reacts to them an event handler that may call
a task, by the rule that an event calls the task, or a case of its own?

**Context.** #57. The rule names user actions, requests to a unit with no UI and start or mount; it says nothing of
events that do not come from the UI.

**Status.** open

**Answer.**

## Q28. Is a query hook keyed by state a request that follows its params?

**Question.** A query hook from a data-fetching library takes a key built from state or props and refetches when the
key changes. By the rule that an effect which watches data does not call a task, it is the same chain, done by a
library. Is it a violation, allowed as a library's cache, or allowed only for reads?

**Context.** Came up while writing #57: the React note names query hooks among the hooks stateful logic may call,
and #57 forbids "request follows its params" hooks of the project's own.

**Status.** open

**Answer.**

## Q29. May a store be a folder with parts?

**Question.** A store has parts only it uses — the type of its API, two implementations. The stores folder was flat,
and as files next to it the entry would be a store importing other stores. Where do the parts go?

**Context.** #55. A server's in-memory store got a second implementation over a database.

**Status.** answered

**Answer.** A store with parts only it uses is a store entry folder in its stores folder, a level's or the app's,
with the rules of any entry folder. Its implementations are parts, not stores, so the entry importing them is not
one store importing another. Written into "Levels and placement", "Imports", "Stateful logic and plain functions",
`SKILL.md` and the architecture-reviewer agent.

## Q30. May a server store read and write its own database?

**Question.** A store "can be replaced — data kept in memory by a database", but a function that does I/O is a task.
Is a store whose API talks to its database a violation? And may one store have several implementations, picked by
the environment?

**Context.** #55. The rules said both, and the reviewer read it as allowed only by reading between the lines.

**Status.** answered

**Answer.** On a server, a store whose API reads and writes its own database through the database's client is
fine: it is the store's own reading and changing of its data, not a step of a business action. Generic I/O, another
service or another store's database is still a task. Several implementations behind one API, picked by the
environment, are fine, laid out as a store entry folder. Written into "Stateful logic and plain functions",
"Tasks", "Imports" and the architecture-reviewer agent.

## Q31. May a root level have more than one start file?

**Question.** A server runs locally and as a cloud function, each with its own start file around the same entry.
The root level allowed one start file, and a start file is not logic.

**Context.** #55, a comment on it.

**Status.** answered

**Answer.** A root level holds one start file per runtime the app runs in, each running the same entry in its own
way; a second start file for one runtime is a violation. Written into "Levels and placement", "Imports" and the
architecture-reviewer agent.

## Q32. May a task be a part of another task?

**Question.** A large task is split into smaller tasks that only it uses. A task was never a part, so each smaller
task had to lie in the tasks folder as a task of its own. Does it?

**Context.** #59. A task that fetches from an outside service and one that reads the platform's storage were each
used by one larger task only.

**Status.** answered

**Answer.** A task that only one other task calls may be a part of that task's entry folder, or a task of its own in
the tasks folder; both are fine. It moves out when a second caller appears, as any part does. A task is still never
a part of stateful logic or of a plain function. Reading or writing a storage directly is I/O, so a function that
does it is a task. Written into "Levels and placement", "Tasks", "Stateful logic and plain functions" and the
architecture-reviewer agent.

## Q33. Where does a store live that two units' tasks share but that holds no UI state?

**Question.** A level shared only stores with UI state. A server cache that the tasks of two units reach, and that no
task of the app's tasks folder reaches, had no place.

**Context.** #59.

**Status.** answered

**Answer.** A level shares any store that no task of the app's tasks folder reaches — UI state, or data the tasks of
its units reach — in the stores folder of the lowest level that covers its users. Written into "Levels and
placement", `SKILL.md` and the architecture-reviewer agent.

## Q34. How does a task run inside a screen transition a plain function plays?

**Question.** A plain function of the UI side swaps the screen inside a transition and has to clear data a task
owns, at the same moment. A plain function may not call a task.

**Context.** #59. Without an allowed way, the plain function redid the task's store change itself.

**Status.** answered

**Answer.** The plain function takes what to run inside the transition as a callback, and the Presenter passes the
task's call: `goHome(() => clearSearch())`. Running a callback is not calling a task. Redoing the task's store
changes in the plain function is a violation. Written into "Tasks", "Stateful logic and plain functions" and the
architecture-reviewer agent.

## Q35. Must a task that writes its failure to a store rethrow when it has nothing to roll back?

**Question.** Not rethrowing was excused for a task that rolls back its change and writes the error to a store. A task
that changed nothing before failing writes the failure the same way.

**Context.** #59.

**Status.** answered

**Answer.** No. A task that writes its own failure to a store where the UI reads it need not rethrow; it rolls back
first only if it changed something. Written into "Tasks", the Zustand note and the architecture-reviewer agent.

## Q36. May a store hold a handle, not plain data?

**Question.** A store keeps the controller of the ongoing request, and tasks cancel it through the store so that the
latest call wins.

**Context.** #59, and Q25.

**Status.** answered

**Answer.** Yes: a store may keep the handle that cancels an ongoing call, next to that call's status. Only tasks
read and use it; a Presenter, stateful logic or a View that does is a violation. Written into "Tasks", "Stateful
logic and plain functions", the Zustand note and the architecture-reviewer agent.

## Q37. May an entry folder in a logic folder hold a constants file?

**Question.** A types or constants file in the logic folder is a violation, while a constants file used only inside
an entry folder is a part. Read together the file is allowed, but the texts clash.

**Context.** #59.

**Status.** answered

**Answer.** The check covers only files outside an entry folder; one inside it, used only there, is a part. Written
into "Levels and placement" and the architecture-reviewer agent.

## Q38. Must a task fail by throwing, not by returning its error?

**Question.** The rules made a task throw on failure and called an error returned as a value a violation. Both shapes
keep the action in the task, the task free of the UI and the state of the call with the caller.

**Context.** #68; it reverses the "throws on failure" part of Q17.

**Status.** answered

**Answer.** No. How a task reports a failure is left to the project, and no check chooses between throwing and
returning. An optimistic update and its rollback stay one task, and a failure shown by units that did not call the
task is still written to a store; such a task need not also report it to its caller (Q35). Written into "Tasks",
its summary in the core README and "Tasks in React".

## Q39. Where does the result of a call go when only the calling unit shows it?

**Question.** "Tasks" let the state of a call stay with the caller or go to a store, but did not say where its
result goes, and its first Good example writes everything to a store.

**Context.** #69. Every part of the app depends on its stores, so the less a store holds, the fewer places break
when it changes.

**Status.** answered

**Answer.** As advice, not a check: what only the calling unit shows — the loaded list, its loading flag, its error
— the task returns and the Presenter keeps; a store is for state several units need, a small store of UI state
shared by a few units included. Written into "Tasks", with a Good example next to `loadShows`.

## Q40. May a plain function of the UI side call a task?

**Question.** A plain function could not call a task, so a toggle that shows a toast, awaits a task and shows an
error toast on failure had to stay inline in the Presenter or take the task's call as a callback (Q34). Both are
harder to read and to test than a plain function that calls the task itself.

**Context.** #62. The same case made the reviewer call such a function's part — a toast's Undo that calls a task —
a task, as "a step of a business action".

**Status.** answered

**Answer.** Yes, when only the UI side uses it — a Presenter, stateful logic, other such plain functions: it calls
the task as a Presenter does, awaits it and decides what the screen shows. A plain function that a task calls,
directly or through other plain functions, still calls no task, and a task still knows nothing of the UI. A part of
an entry folder that calls a task and decides what the screen shows keeps its kind. The callback of Q34 stays
allowed, no longer the only way. Written into "Stateful logic and plain functions", its summary in the core README,
"Entry folders", "Tasks", "Imports" and "Stateful logic in React is a hook".

## Q41. Does a child get store data and task calls from its parent, through props?

**Question.** "Imports" said "data comes down through props", which reads as advice to pass data down. A parent
read the store once, computed a view and handed its children values and callbacks that only call a task, and no
check reported it. Nor was it clear whether a Presenter that only reads fields of its prop is a pass-through one.

**Context.** #60, after #69: what only one unit shows stays in its Presenter.

**Status.** answered

**Answer.** No. A child unit reads the store and calls the task in its own Presenter; a Presenter that hands a
child unit a value read from a store or computed from one, or a handler that only calls a task, is a violation.
Props carry the item a list repeats the child for — whole, its id or a ready row — and options of the look. A
component, of the ui-kit or a components folder, may get any value or handler: it has several users. What
several units read is a store, in the shape they read it; what one unit shows stays in its Presenter (Q39). A
plain read of a prop's field is not a computation, so a Presenter that only returns its props or their fields is
a pass-through Presenter. Written into "View and Presenter", "View and Presenter in React", "Imports" and
"Stateful logic and plain functions".

## Q42. May a View read its own style table by a key?

**Question.** A component whose look depends on a variant keeps a literal table of styles above its View, and the
View reads a row by a key from its Presenter (`STYLES[size]`). "View and Presenter" calls a value picked by a
condition a computation (Q10), so the reviewer would move the read to the Presenter.

**Context.** #61, from a project that follows the plugin and kept the table in the View as a local exception.

**Status.** answered

**Answer.** Yes: the key is ready and the table is a plain value, so the read is a style lookup, like a theme
value. The key's default and a key chosen by a condition stay in the Presenter, as Q10 says. Written into "View
and Presenter" and "View and Presenter in React", with a Good example of the table checked by `satisfies`.

## Q43. Does a ref of one inline handler count as a group of state?

**Question.** A Presenter kept a reference to its input, used only by the clear handler to move the focus back,
next to a debounced search. The reviewer warned that these are two groups of state that could move out as stateful
logic, though moving the reference out would make stateful logic that only hands the Presenter that reference.

**Context.** #67, from a project that follows the plugin and left the Presenter as it was.

**Status.** answered

**Answer.** No. A reference to an element that only one inline handler uses, to move the focus, forms no group,
like a value computed from the input; the short inline handler that uses it is allowed by "View and Presenter".
Written into "Stateful logic and plain functions" and "Stateful logic in React is a hook".

## Q44. May a View read a text from translation resources?

**Question.** A View could call only its Presenter and styling hooks, so a translation hook in a component was a
violation, and every text went through the Presenter, which bloated it and tied its tests to the translations.

**Context.** #23, the same question as Q4 and Q42 of what a View reads on its own.

**Status.** answered

**Answer.** Yes: a text by key is markup, like a style by name or a row of the View's own style table. The key is a
literal and the parameters are ready values from the Presenter; a plural form or a format declared in the resource
takes a ready raw value, since how it is shown is the resource's concern, like a theme. A key built from data, a
computation in the parameters, a text chosen by a condition and reading or changing the language are violations: a
text that depends on data is built by the Presenter. Written into "View and Presenter" and "View and Presenter in
React".

## Q45. May the shared package hold runtime code that two apps share?

**Question.** The shared package held types only (Q22), so code a client and a server must run the same way — the
rule of valid credentials, schemas, a generic request function — was copied into each app, where the copies drift
apart unseen, or was kept in the shared package as a written exception.

**Context.** #81, split out of #35; from a project that follows the plugin.

**Status.** answered

**Answer.** Yes, when two or more apps use it and it imports no app: plain functions on the shared types,
constants, schemas, and code that would lie in an app's pure zone, generic I/O included. A store, a task, stateful
logic, a component and code only one app uses stay violations there. A file of the shared package is checked as its
kind, and for the by-kind import limits it counts as the pure zone of the app that imports it, so only a task calls
its generic I/O. This replaces "types only" of Q22. Written into "Imports", with a line in "Placement by users" and
"Pure zone", `SKILL.md`, the session-start hook and the architecture-reviewer agent.

## Q46. Does a middleware that answers the request or passes it on do "what follows" itself?

**Question.** A middleware is a task, and a task leaves to its caller what follows the action; yet a middleware
answers the request with a refusal and passes it on to the next handler itself, so it read as a violation of
"Tasks".

**Context.** #83, after #77 placed a middleware as a task.

**Status.** answered

**Answer.** No. The caller of a middleware is the framework's chain of handlers, so the refusal it answers with and
passing the request on are its result, as a returned value is another task's; what follows — the handler of the
route — stays with the chain. The middleware is no exception to the Rule. Written into "Tasks".

## Q47. What kind of code is a runtime schema, and is a file of several schemas one thing?

**Question.** A runtime schema is built once, like a constant, but holds logic and is called, like a plain
function, and the rules named neither. So a schema had no place of its own, "One thing per file" did not say whether
several schemas of one subject are one thing, and the reviewer decided the same schema file differently between
runs.

**Context.** #85, from a project that follows the plugin; after Q45 let the shared package hold schemas.

**Status.** answered

**Answer.** A schema is a plain function written as data, not a constant: it is called and holds logic, and as a
constant a View could import it and it would move to a constants file. It is placed and imported as a plain
function, with no rule of its own. One schema per file, not a subject per file — "a subject" is a judgement: a
schema with its inferred type is one thing, a part of it with no other user stays in its file, and two schemas with
users of their own in one file are a violation. The inferred type is part of the schema's API. The core names no
library and needs no stack rule. Written into "Stateful logic and plain functions", "One thing per file", "Types
and constants" and the architecture-reviewer agent, which also reads a project's written exception that names
schemas as covering every schema file. Changed by Q55: a schema is placed and imported as a type, not as a plain
function.

## Q48. Is a library's state in the pure zone a store, and who reaches it?

**Question.** A library object that holds state — a queue of messages made in the pure zone, filled by a function
next to it and shown by a ui-kit component — fit no rule. As a store a View could not import it, and the Presenter
that only returns it to its View read as a pass-through; yet the store rules were written for levels, and the pure
zone has no stores folder.

**Context.** #70, moved out of #67 and #54; from a project that follows the plugin.

**Status.** answered

**Answer.** It is a store of the pure zone, not an object a View mounts as it mounts a theme: it changes while the
app runs and is written from elsewhere. It lies in the lib folder, in the folder named by its subject, next to the
code that fills it; a `stores/` folder there is a folder named by a kind. A plain function and stateful logic of the
pure zone and the Presenter of a ui-kit component reach it, other code only through them, and a View that imports
it is a violation, as with any store. A Presenter that hands its View the store's object, for a library component
that subscribes to it by itself, reads the store: it stays, and it is not a pass-through. Written into "Pure zone",
"Stateful logic and plain functions", "View and Presenter", "View and Presenter in React", "Imports" and the
architecture-reviewer agent.

## Q49. Is a function's own result type part of its API?

**Question.** A function that joins two others names their result types to build its own. "Never export a type
from one of its users" made each import a violation, deriving the type without its name passed, and the reviewer
decided the same code differently between runs.

**Context.** #54, from a project that follows the plugin, whose style gives every function that returns an object a
named result type.

**Status.** answered

**Answer.** Yes. The type of a function's parameters or of its result — the type written for its options or its
return value — is part of the function's API, as a pure-zone module's types are and as a type goes the way the code
does: it is declared in the function's file, and a file that may import the function imports it from there by
name, however many files do. A type the function only uses, which other files use without it, still goes to the
types file. Written into "Types and constants" and the architecture-reviewer agent.

## Q50. Where do the start file and the test infrastructure lie once `lib` is set?

**Question.** With `lib` set, the root level is a folder of its own and the start file and the test runner's setup
file lie beside it, in no app: the reviewer assigned a file to an app only through its root, its pure zone, its
tasks folder or its stores folder, so it might not check them.

**Context.** #54, from a project that moved its root level into a folder of its own with `lib`.

**Status.** answered

**Answer.** With `lib` set, the start file lies in the folder that holds `root`, beside the root folder, and is
checked as a start file; without `lib`, at the root level's root, as before. The test infrastructure — a setup file
of the test runner, fixtures the tests of two or more places share — lies in one folder beside the start file,
named by the project's convention; it is not part of a level's shape, only its place is checked, and code other
than tests that imports from it is a violation. A fixture the tests of one unit use lies with those tests. Both are
files of their app. No config key: their place follows from `root`. Written into "Levels", "Pure zone", "View and
Presenter in React", `SKILL.md`, `references/config.md` and the architecture-reviewer agent.

## Q51. May a ui-kit component hold generic text its user cannot replace?

**Question.** "Pure zone" cleared a generic default its user can replace, such as "Close" on a dialog. A pagination
with fixed "Next page" and a search field with a fixed "Clear" fit neither that nor the app's own text.

**Context.** #54, from a project that follows the plugin.

**Status.** answered

**Answer.** Yes. Generic text that names no domain and no screen of the app is not the app's text, whether its user
can replace it or not: what the text names decides, not whether it is a prop. A project that translates its
interface makes such text replaceable for its own reasons; the rules do not ask for it. Written into "Pure zone"
and the architecture-reviewer agent.

## Q52. Does a types file count as a user of its own types?

**Question.** A type in a types file is named by one file outside it and by another type of the same types file.
"A type in a types file with one user file is a violation" did not say whether the use inside counts.

**Context.** #54, from a project that follows the plugin.

**Status.** answered

**Answer.** No. The users of a type in a types file are the files outside it; a type another type of the same types
file is built from stays there with it, whatever the number of its other users. Written into "Types and constants"
and the architecture-reviewer agent.

## Q53. What is a route handler, and what may it do?

**Question.** A server's route handler parses the request, calls a task and answers with its result or an error.
The reviewer read it "by analogy" as a Presenter, as no rule named it, and nothing said when the steps in a handler
are a business action.

**Context.** #35, from a project that follows the plugin; after Q47 named a schema a plain function.

**Status.** answered

**Answer.** A route handler is no kind of its own: it is the entry of a unit with no UI, or a part of it — a
function the entry calls, in its file or in the logic folder — with the imports "Imports" already gives that entry.
It turns the request into the task's arguments, calls the task, and turns its result or its error into the answer;
it may check the request by a schema and answer a refusal. An order of business steps in it — two or more tasks
joined by conditions on the data, a store reached directly, I/O — is a violation: it is a task. Written into
"Levels", "Tasks", "Imports" and the architecture-reviewer agent.

## Q54. Is a state update during render allowed stateful logic?

**Question.** A hook drops the chosen page when the query changes by setting state during render, and no rule's
"How to check" covered it, so the reviewer left it as a note.

**Context.** #35, from a project that follows the plugin.

**Status.** answered

**Answer.** Yes, when it resets state because an input changed: it is allowed stateful logic and not reported.
Advice, not checked: a value kept together with the input it was chosen for needs no reset. An update during render
that follows a value to call a task stays a violation of "Tasks". It is a React matter, so it is written into
"Stateful logic in React is a hook" only, and into the architecture-reviewer agent.

## Q55. Why does a schema follow other rules than the type of the same data shape?

**Question.** Q47 placed a schema as a plain function, so a schema used by tasks lay in the app's tasks folder. A
store may import a type but nothing from the tasks folder, so it could not name the type inferred from that schema
without an exception.

**Context.** #95, after the app's types folder (#94); it cancels a part of Q47 on purpose.

**Status.** answered

**Answer.** A schema and a type do one job — they describe a data shape — so they follow one rule: a schema is a
data shape written as a value, placed where a type with the same users goes and imported by whatever may import that
type. Its one difference is a file of its own, named as the schema, with the inferred type declared in it: beside
its one user; at the level's root, beside the types file, for two or more users within a level — a schema two files
of one unit use leaves the logic folder; in the app's types folder when a file of the app's tasks folder or stores
folder is among its users; in the shared package or the pure zone as before. A schema is still not a constant. "A
View imports none" is gone: a schema called in a View is a computation, which "View and Presenter" already forbids.
Rejected: a `schemas/` folder — a folder named by a kind of code; a hand-written type in the types folder checked
against the schema — two records of one shape; a type-only import from the tasks folder for a store — an exception.
Written into "Types and constants", with links from "Stateful logic and plain functions", "One thing per file",
"Levels", "Placement by users", "The app's folders", "Imports" and "Tasks", and into the architecture-reviewer
agent.

## Q56. May a project close its stores behind named reads and writes?

**Question.** Every reader and writer reaches a store through the store's own API, so the rest of the app depends
on the store's shape. Is a second style — plain data behind named functions — a rule for everyone, an option, or
nothing?

**Context.** #88, after the app's types folder (#94) and the schema placement (#95), which let a store import the
types of its data.

**Status.** answered

**Answer.** An option: the config key `storeAccess`, at the top level and in each app of `apps`, `"direct"` by
default — the rules as they were — or `"closed"`; any other value falls back to `"direct"` and the user is told.
Both styles are valid, and the closed one costs a folder of four files per store, so a project chooses. Under
`"closed"` a store of a stores folder is a folder named as the store: the store file with data only, `reads` — a
private getter with a read function and a read subscription over it — `writes`, plain functions named `…InStore`
that change only their own store, and `index`, which re-exports the two and is all the outside imports; the store
object's own API is a violation outside the folder. No type leaves the folder: the types of the data lie in the
level's types file or the app's types folder, a schema's type the same way, never through an import from the app's
tasks folder. The file names are a default, judged only for being the same in every store. A store of the pure
zone, a server store over its own database and a store with several implementations stay as they are in both
modes. Written as a rule of its own, "Closed store access", since "Stateful logic and plain functions" is at its
budget, with "Closed store access in Zustand" — `createStore`, `useStore(store, getter)`, `getState()` and
`setState()`, the `AbortController` of a call through a read function and a write, by tasks only — and with links
from "Stateful logic and plain functions", "One thing per file", "Entry folders", "Imports", "Types and
constants", "A Zustand store" and "Stateful logic in React is a hook"; into `SKILL.md`, `references/config.md`,
the session-start hook and the architecture-reviewer agent, which reports nothing of it under `"direct"`.

## Q57. Is a constant a schema or a function is built on part of its API?

**Question.** A schema checks a length by a constant declared next to it, and a form imports that constant for its
hint. "Types and constants" said a constant two or more files use is never exported from one of its users, while
the Good example of "Imports" showed a plain function with its constant, so the reviewer reported it on every run
as a finding that can be argued.

**Context.** #90, after the schema placement (#95).

**Status.** answered

**Answer.** Yes: a constant a schema or a function is built on, and that its callers need, is part of its API, as
the type inferred from the schema and the type of a function's parameters are. It is declared in the file of the
schema or function and imported from there by name, however many files do, in an app as in the shared package.
"Built on" means the schema or function uses the constant in its own code — that is what the reviewer checks. A
constant it does not use itself is not part of its API and goes to the constants file by its users. Written into
"Types and constants", with "One thing per file" and the example of "Imports" following it, and into the
architecture-reviewer agent as a case that is no finding on every run.

## Q58. Is an app that uses only a shared schema's type a user of the schema?

**Question.** A schema lies in the shared package; one app checks data by it, the other only types its request by
the type inferred from it. "Imports" sends code only one app uses to that app, so the reviewer decided it
differently across runs: no finding on most, and on one a finding with a hand-written copy of the type as the fix.

**Context.** #91, after the schema placement (#95) and the constant of a schema's API (#90).

**Status.** answered

**Answer.** Yes: a schema is placed by its users as a type is, and the inferred type is declared in the schema's
file, so an app that uses only that type counts as a user of the schema, and the schema stays in the shared
package. A hand-written copy of the type in the second app is two records of one shape, which drift apart. Code
only one app uses, with no type another app needs — a path schema only the server checks — still goes to that app.
Later changed (#165): a warning when the caller names the later task whose users make the place right (Q103).
Written into "Imports", in the shared package's allowed targets, its violation and both examples, and into the
architecture-reviewer agent as a case that is no finding on every run. Word budget of `core/imports.md` raised
1700→1750: the file was at its budget.

## Q59. Is a function declared inside a body a second thing in the file?

**Question.** A task declares a one-line function in its body that closes over a value of the call — the request
it started — and reads it twice after an `await`. "One thing per file" calls a task and a function it is split
into a violation, exported or not, and did not say whether such a local function counts, so the reviewer decided
the same code differently on two full runs: three findings on one, none on the other.

**Context.** #89.

**Status.** answered

**Answer.** No: a function declared inside the body of a thing that closes over the values of one call — its
parameters or locals — and has no user outside that call is part of the body. Moving it out costs a file, an entry
folder and changed import paths for one line, and adds a parameter for what the closure already held. It holds for
every kind of code: a task, a Presenter, stateful logic, a plain function. The opposite case: a local function
that closes over nothing of the call is a file-level function written inside the body, and is a second thing as
one at file level is; a function at file level that the thing is split into stays a violation. The check is by
where the function is declared and what it closes over, not by its length or by whether it has a meaning of its
own, which cannot be checked. Written into "One thing per file" and into the architecture-reviewer agent as a case
decided the same way on every run. Word budgets raised: `core/one-thing-per-file.md` 450→550 and
`agents/architecture-reviewer.md` 1750→1800 — both files were at their budgets.

## Q60. Does a Presenter return a flag that only repeats that a value is there?

**Question.** A Presenter returned `hasImage`, computed as "the image is not null", next to `imageSrc`, and the
View chose by the flag. "View and Presenter" allowed both a ready flag and a ready value that is there or not, and
did not say which one a Presenter gives when the flag only repeats the value's presence. The core also worded the
choice of one of two parts for a flag only, so choosing by a value was covered by the React rule alone.

**Context.** #93, found twice in a project that follows the plugin.

**Status.** answered

**Answer.** No, and it is a violation, not advice: the check is that the flag is computed from nothing but the
presence of a value the Presenter also returns. A View shows or hides a part, or chooses one of two, by the value
itself, and the Presenter decides whether it is there. The argument for the flag — the condition may change later,
and then only the Presenter should change — holds without it: the Presenter returns no value when the part is
hidden for any reason. A separate flag is right when showing and presence differ: a value that is there but counts
as empty (a count of zero), a choice by a ready key, a value the View needs while the part is hidden. Written into
"View and Presenter" and its React side, which says it is the same case as a component's ready props or `null`.
Word budgets raised: `core/view-presenter.md` 1200→1300 and `stack/react/view-presenter.md` 1150→1200 — both
files were at their budgets.

## Q61. Whose are the files beside the root folders of two apps that set `lib`?

**Question.** With `lib` set, an app's start file and test infrastructure lie in the folder that holds `root`,
beside the root folder (Q50). Two apps of one config that both set `lib` and whose `root` folders share a parent
folder leave a start file or a test setup file there with two owners, so the reviewer cannot tell which app, and
so which stacks, check it.

**Context.** #87, found while the start file beside the root folder was written (#54).

**Status.** answered

**Answer.** Neither's: the layout is a config error, not a supported one — each app that sets `lib` needs a parent
folder of its own. No rule finds the owner by the entry a start file runs, and no config key names it: both cost
more than moving one app's folders. The apps are still used and their other files are checked as before; until
the config is fixed, a start file and test infrastructure in the shared folder are files of no app and are not
checked, and the reviewer names them under Warnings with the reason. The same holds for a tasks folder, stores
folder or types folder two of those apps have in common, which is what their defaults next to `lib` give when
`lib` lies in that folder too. Apps with `lib` in separate parent folders, and apps without `lib` — whose start
file lies at the root level's root — are untouched. Written into the session-start hook, which names the apps and
the folder, `references/config.md`, the skill's `apps` key and the architecture-reviewer agent. Word budgets
raised: `references/config.md` 650→750 and `agents/architecture-reviewer.md` 1800→1850 — both additions are new
cases, and neither file had text that repeats.

## Q62. May the reviewer state a project fact it did not read in the repository?

**Question.** The reviewer's report named facts about the project that were not true: a config value "not in the
config, so it takes its default" that both apps set, files said to point to a file that no file names, and a
project exception cited from a file that was deleted and committed. The text came from the agent's context — the
project rules loaded when the session started — not from the repository. None changed a finding, but a reader
takes the preamble and the warnings as checked.

**Context.** #92, found in a project that follows the plugin.

**Status.** answered

**Answer.** No: the reviewer states a fact about the project only when it read it in the repository in that run,
and names what it did not read as "not read", never as missing. A config value is named as its default only when
its key is absent from the config read — with `apps`, absent from that app. A project exception known only from
the context is read in the file the context names; when the file or the text is not there, the exception is not
applied and is named under Warnings. The plugin sets no fixed path for a project's exceptions: they lie in the
project's own rule files. An exception the caller gives is applied as given — the caller answers for it. Written
into the architecture-reviewer agent. Three lines that repeated the agent's own text were cut first; word budget
raised: `agents/architecture-reviewer.md` 1850→1950 — the rest is new text with nothing left that repeats.

## Q63. Where do the statements go that the cards of the kinds do not carry?

**Question.** Seven cards of 400 words replace four rules of 6,600: "View and Presenter", "Stateful logic and plain
functions", "Tasks" and "Types and constants". A card has no **Why.** and no list of checks, so most of their text
cannot move as it is. What happens to a statement a card has no line for?

**Context.** #111, part of the rewrite of the rules as a model (#101); "Adding a case" in `rule-format.md`.

**Status.** answered

**Answer.** It goes to the first place that fits. What the model already says — who may call whom, where code
lies, a schema as a variant of a type — is said there only. A case met in any project is a line of a **Cases.**
table. A decision that only had to be worked out stays in this log and holds: a View that only chooses between
screens and a Presenter that returns a child's props (Q9, Q11), a task as a part of another task (Q32), a store
with several implementations (Q29, Q30), a failure thrown, returned or written to a store without a rethrow (Q35,
Q38), the result only the calling unit shows (Q39). Worked out here, with no question of their own before:

- A delay that follows a value until it settles and then calls a task is the watching of state the card of a
  task forbids, as a "request follows its params" piece is.
- Advice, not checked: a value the event does not choose, such as the current page, the task reads itself; where
  changes may run in parallel, a rollback undoes the task's own change, not a snapshot of the whole state.
- A part of a props type that several logic files need lies in the types file, as any type two files use; the
  app's types folder counts as one types file when the users of its types are counted (Q52).

The cases of an app with no UI, of schemas, of translation texts and of a library's state in the ui-kit are not in
the cards: they wait for the additions (#102), and their decisions hold meanwhile (Q30, Q44, Q46–Q48, Q53, Q55,
Q57). The advice of a project module of tasks, one per request, is gone: a lib module takes its place (#104).

## Q64. May a task run a callback of the UI side its caller passed?

**Question.** A screen transition should wrap only the store write of a task, not the request before it, so the UI
side cannot wrap the whole call. The task takes a callback and runs its own store change through it:
`selectGenre(genre, present)`. The rules stated only the other direction (Q34), and the reviewer reported this
form on some runs and not on others.

**Context.** #97, found in a project that follows the plugin.

**Status.** answered

**Answer.** Yes. The store change stays in the task, and the task imports nothing of the UI: what the callback
does is its caller's, as it is when the UI side wraps the whole call. So only what a task imports and calls
directly counts, and a callback that reaches it as an argument is not reported; a task that imports the screen
transition itself is a violation as before. A plain function "that a task calls" became one "that a task
imports", so that the card of a plain function does not cover such a callback. Written into the cards of a task
and of a plain function, "Tasks in React" and the architecture-reviewer agent. No budget raised: the examples of
the card were shortened, and the reviewer lost words that repeated its own text and a list of folders that its
reading order names.

## Q65. Is a call to the world outside `lib` a violation, and where does a lib module keep its state?

**Question.** With `lib` as the place of the modules that hide an integration, is a call of the platform's API in
a Presenter or in a plain function a violation or only advice — a short handler that moves the focus is allowed
inline. And where does a module keep state that outlives a call, such as the last value of a subscription: in its
core, or as a store?

**Context.** #104.

**Status.** answered

**Answer.** By the meaning of the call. Getting a value from outside the app or sending one out — the network, a
storage, geolocation, a subscription to the window size, an SDK — outside `lib` is a violation. Acting on an
element the UI itself owns — focus, scroll, selection, measuring its own element — is the UI's work and stays
where it is. State that outlives a call is a detail of the module: it lies in its core or in an adapter that is
stateful logic, is not seen from outside and is changed by the module only. It is not a store, and `lib` imports
no store; a value the app's code must change is put into a store of the app by a task. A module's code always lies
in `core/` or `adapters/`, even one function, and an empty folder is not created. The kind "generic I/O" and
"only a task calls it" (Q22 and the answers after it) no longer hold: who calls `lib` is decided by meaning.
Written into the card of lib.

## Q66. Where do the statements go that the five rules on places and imports carried?

**Question.** "Levels", "Placement by users", "Entry folders", "One thing per file" and "Imports" held about 5,500
words; the card of a unit has 650, and the laws are stated only in the model. What is kept, and where?

**Context.** #112, with a note of the stage 3 review (#118): the table of kinds has no row for the start file and
none for the entry of a unit with no UI, and they are not added to the model.

**Status.** answered

**Answer.** A statement that is a law stays in the model only: the shape of a unit, the one entry of a module
folder, the lowest place that covers the users, the two tables of imports, one thing per file. The card of a unit
keeps what a law does not settle, one line each: what the logic folder and its tasks folder hold, entry folders
and their parts, who imports a Presenter, the root level, the start file, tests and the test infrastructure, a
function declared inside a body (Q59), the files the limit skips. The two rows the model lacks are lines of the
card: what the start file imports, and what the entry of a unit with no UI imports. Shared behaviour of the UI is
no longer "a component, never shared logic": a function or stateful logic with users in two units lies in the
app's logic folder, or in utils when it knows nothing of the app. A constants file in the app's tasks folder is a
violation, as a types file there is: a constant is placed as a type, so one the app's folders share lies in the
types folder. The model itself is unchanged.

Not in the rule text until the additions (#102), their decisions holding meanwhile: several apps and the shared
package — no level spans two apps, an import from another app, what the shared package may hold, code only one app
uses, the type inferred from a shared schema (Q58); an app with no UI — a middleware as a task, an error class of
the base a handler answers with, a store over its own database, a store entry folder that picks an implementation;
schemas — one per file, placed as a type. Dropped as advice: a child unit needs no prefix of its parent's name, an
integration test goes through the entry, which imports use a relative path.

## Q67. Which cases are additions, and what is the condition of each?

**Question.** A stack is read only when a project declares it, and the rest was read on every review. Which cases
leave the cards, and by what can the reviewer tell, before it reads the rules, that a change has one?

**Context.** #102, part of the rewrite of the rules as a model (#101); the cases Q63 and Q66 left for it.

**Status.** answered

**Answer.** Six additions, each a folder named as its condition with a file per card it adds to. Three are read
by the config: an app with no UI — the app's `stack` names no UI stack, which a stack's README says of itself, so
no config key was added; several apps and the shared package — `apps` or `shared`; closed store access —
`storeAccess` is `"closed"`. Three are read by a file of the change: a schema; a file that reads a text from
translation resources by a key; a file of the ui-kit that keeps data longer than one call, or a file that imports
one. An app with a UI that declares no UI stack gets the addition of an app with no UI too: it only adds cases
for a unit with no View, so nothing is judged wrongly. The model keeps its own lines on these cases — the entry
of a unit with no UI, a schema as a variant of a type, the shared package — and no addition overrides them. The
core rule "Closed store access" became an addition with the same checks; its exceptions to "one thing per file"
and "one entry" are now what the model and the card of a unit already say of a closed store and of a store's own
reads. "The places of an app" is not an addition and no card yet: it stays a rule under `old`. The reviewer
decides every condition before it reads an addition and names the ones it read in the first line of its report.

## Q68. Who may read the handle of "the latest call wins", is a count a reading, and may a test assert on the store object?

**Question.** Three points of closed store access. Only tasks might use the handle a store keeps (Q25, Q36), while
every read of a closed store has a read function and a read subscription: an exported subscription no one may
call. A read that only returns the length of the store's list was passed with three callers and doubted with
one. And a test might import the store file "to set up and reset state": may it also read the whole state of the
store object in an assertion?

**Context.** #98, found while a project moved all its stores to `"storeAccess": "closed"`.

**Status.** answered

**Answer.** Who reads the handle is not judged: it is data of the store as any other, and who cancels a request is
a decision of the implementation, not of the abstractions the rules cover. "Only tasks use it" of Q25 and Q36 no
longer holds, in both modes: the card of a task keeps only that the task cancels its ongoing call through a handle
kept in a store, and "Store: Zustand" lost the violation; "every read has both forms" has no exception. The
length of a list and a field of an item picked by id are readings of the store's data, whatever the number of
callers; a read that computes for one user — a page's title — stays a violation. A test's use of the store object
is never a violation: it may read the whole state in an assertion. Written into the addition of closed store
access, the card of a task and "Store: Zustand"; the reviewer agent names none of the three and is unchanged.

## Q69. What did the rewrite as a model leave open of the follow-ups of 0.3.4?

**Question.** The follow-ups of the 0.3.4 release (#96) were written against the rules of that version: six checks
only a reviewer run can make, six gaps in the rules, four repeats and the place for the reason of a raised word
budget. Which of them do the model, the cards and the additions already settle, and what is still to decide?

**Context.** #96, read again after the rewrite of the rules as a model (#101) and the places of an app (#103).

**Status.** answered

**Answer.** One rule text changed; the rest was settled by the rewrite.

- A Presenter or other stateful logic may call a read function of a closed store, in a handler and elsewhere: the
  addition of closed store access names it as allowed. A read subscription in a task or a plain function, and
  any call from a View, stay violations. A handler that reads the store to decide whether to call a task is
  still a violation by the card of a task: the condition is the task's.
- The gaps the rewrite settled. Two apps that resolve one folder for the same place — by roots in one parent
  folder or by a key of a place — are a config error (`references/config.md`, the session-start hook). The places
  lie only beside the root level, so the types folder and a level's types file no longer share a parent. A file of
  the types folder may import another file of it: the row of types in the model's table of places. Inside a
  place the table of kinds decides, so the imports inside a store's folder break nothing, and the addition states
  the ones of a closed store itself. Where the type of a closed store's data is declared is no longer a line of
  the card of a type with its exception elsewhere: the addition says which lines of the cards it takes the place
  of.
- The repeats. The flag that only repeats the presence of a value is in the card of a Presenter only. "Under
  `"direct"` nothing is checked" is in the **When.** of the addition only; `SKILL.md` and the reviewer hold the
  condition, not the statement. The condition of the app's types folder is in the model; the addition of schemas
  now says a schema file lies there when a type with the same users does, and no longer states the condition. The
  reviewer's lines "on every run alike" went to the cards; what it kept on a written exception names no kind of
  code now — that a written exception that names schemas covers every schema file is a case of the addition of
  schemas, and the reviewer keeps the general line, which is how a review applies an exception.
- The six reviewer checks are cases of the eval suite: `nickname-and-comment-fields`,
  `sign-in-client-and-server`, `welcome-banner`, `quantity-picker`, the pair `help-panel-one` and
  `help-panel-two`, and `shop-and-admin-apps`. The read function in a Presenter got a case of its own,
  `photo-grid-and-share-link`.
- The reason of a raised word budget is written in `CHANGELOG.md`, in the line of the change;
  `docs/rule-format.md` says so since #110.
- Not changed: tables keep one case per line, so their lines stay longer than 115 characters; and the files that
  sit at their budget stay there — a change to one of them shortens it first, as `docs/rule-format.md` asks.

## Q70. What did the first runs of the eval suite leave to decide about the reviewer's report?

**Question.** The baseline of the eval suite and the stages before it (#99, #100, #106–#109) showed reports that
differ from run to run in form, not in what they find: a place counted once or twice, a numbered entry for a
file that is not flagged, a version that was not read, parts the format does not name. Which of these is the
reviewer's to fix, which the graders', and what stays as it is?

**Context.** #122, with the entry of #123 on the numbered "not a finding" line.

**Status.** answered

**Answer.**

- A place that breaks a card and an addition or a stack file that adds to it is one finding that names both:
  the stack file only says how the card looks in its technology, so it is one rule there. The count graders keep
  one number. Two cards that one place breaks stay two findings.
- The list of findings holds findings only. Both sides hold it: the report format says so, and the grader
  `findings-list` fails a list with another number of numbered entries than the count.
- A finding that only follows from another — a file that imports a misplaced one — gets no statement of its own.
  It was seen in one run of three of one case, and such a statement would also take away the second finding of a
  pair where the import breaks law 4 by itself (`header-and-profile`). The reviewer already reports only what a
  text covers.
- A review of code as it is with a folder named and no project root takes a default, not a stop: the named folder
  is the project root, and with no config there every default applies, with a warning. With a root named and no
  config the review stops as before: there the caller said where the config should be.
- A review of code as it is skips every step that needs the home folder, also when a shell is granted. The rules
  come by the path the caller gives or by the plugin root variable, so the warning about a newer installed version
  is not shown in this mode; `docs/evals.md` says so.
- The report of a clean case stays out of the eval result. A clean case that failed is run again with
  `--keep-temp`: a judge call on every clean case of every run costs more than the rare second run.
- The results of two models are compared by `evals/compare.mjs --two-models`, for the control run before a
  release; without the option they are refused, since a baseline is compared only on its own model.
- A case whose one file is wrong in several ways (`help-panel-two`, a pair with one tree under two configs) does
  not grade the number of findings: it grades that no finding lies outside its known files.
- Left without an eval case: a part imported from outside its entry folder and a store of a level that an app
  task reaches — one cause shows in two files, the misplaced one and its importer, as the pair of
  `header-and-profile` already measures; code that reaches the world from a Presenter, since the kind "generic
  I/O" is gone and `layout-note-and-trial-button` holds the lib module; a folder two apps have in common, which
  is a config error the session-start hook reports and its tests cover.

## Q71. What did the suite on the rewritten rules leave to decide?

**Question.** The eval fixtures were moved to the places of the model and the suite was run on the rewritten
rules (#115). Some cases failed for the same reason in every run. Which of these is a rule the rewrite lost,
which the reviewer's wording, and which the fixture's?

**Answer.**

- A test lies beside its code or in a tests folder there. The rules of 0.3.4 named both; the card of a unit kept
  only "next to its code", and the reviewer reported a spec in a tests folder as a judgement. The card names
  both again.
- Under `"direct"` a handler of a Presenter or of stateful logic may call a store's own API, in Zustand
  `getState()` and `setState()`: the card Store lets a Presenter call the API, and the stack file had narrowed it
  to tasks and plain functions by naming only them.
- A server call in a store is no single violation any more: it breaks the card Store, and the card Lib when the
  store calls the network itself, or law 4 when it imports the server module. Two cards that one place breaks
  stay two findings (Q70), so the case that holds it grades no count, as `help-panel-two`, and the case of a
  closed store's write holds another violation — a write whose name does not end with `InStore`.
- A fixture keeps every request in a lib module, also when it checks something else: a clean tree is clean under
  every card. A fixture that must keep I/O where it is wrong — a storage read in a plain function — keeps it
  direct.
- The additions of an app with no UI, of several apps and of closed store access get a grader of the first line
  in the cases that already meet them, not fixtures of their own.
- The count line of a report is the number of entries of its list. One entry may name two rules; counting rules
  made the line and the list disagree.
- A review of a folder named with no project root: the agent file states the stop on a missing config first and
  the exception after it. Stated as two branches of one sentence, the reviewer took the named folder for a root
  the caller named, and stopped.
- `welcome-banner` set `root` to the value that is also its default, and two runs of three called the key
  absent or a default. Its fixture now has the root folder `src/Shell`; the two runs after the change passed.

**Context.** #115; the runs and their numbers are in `docs/evals.md`, "The baseline of 2026-12-01".

**Status.** answered

## Q72. May a logic file import another unit's props type from that unit's entry?

**Question.** A Presenter that returns a child's props ready names the child's props type. The card of a unit
said a logic file imports no entry, its own unit's too, even for a type; the card Type said the users of a props
type import it from the View, which passes it on. The reviewer flagged the import under the first and doubted it
under the second, and left the same import from a ui-kit component's entry alone.

**Context.** Found in a project that follows the plugin, on the rules of 0.4.0 (#138).

**Status.** answered

**Answer.** Yes. A type of a unit's API — its props type, and the types that are part of it — stays with that
API (law 3) and is imported from the unit's entry, which passes it on; a ui-kit component is a unit, so its entry
is the same case. From a unit's entry a logic file imports nothing else, and from its own unit's nothing at all:
its own Presenter declares the props type the View passes on. Written into the card of a unit, row "The
Presenter"; the card Type is unchanged. `address-form-and-footer` holds the allowed import from a child's entry
and from a ui-kit entry; `price-list-cart-and-inbox` holds the import from the own unit's entry.

## Q73. May a lib module call the module of the app's server?

**Question.** A module of feature flags keeps them up to date by asking the server, so it calls the server
module. The card Lib said the server module is "called by tasks", and the reviewer flagged the call; the row
"What a module imports" lets a lib module import another through its `index`, and there is no task inside lib.

**Context.** Found in a feature flags module that polls the server through the server module, on the rules of
0.4.0 (#139, split from #130).

**Status.** answered

**Answer.** Yes, through the module's `index`, as any other lib module. "Called by tasks" is about the callers in
the app's code: a Presenter that wants a request calls a task, not the server module. Written into the card Lib,
row "The module of the app's own server". `beta-banner-and-flags` holds a flags module that polls the server
through the server module's `index`; `quote-search-and-countdown` holds a Presenter that calls a request itself.

## Q74. Is an adapter with no caller yet ahead of a need?

**Question.** The row `adapters/` of the card Lib said "code fitted to a need the app has, not ahead of one".
The reviewer read it as "an adapter with no caller is a finding", and flagged a module built as the base of the
next tasks of the same release, whose callers came in later commits.

**Context.** Found in a project that follows the plugin, on the rules of 0.4.0 (#131).

**Status.** answered

**Answer.** No. Lib is a base and is not placed by its users (law 3), so a caller still to come decides nothing.
Ahead of a need is code fitted to a need the app does not have: a conversion no one asked for, a second shape of
the same answer. Written into the card Lib, row `adapters/`: an adapter may come before its first caller, and
never as such code. `greeting-and-location` holds a module whose adapter no file calls.

## Q75. May a function that acts on an element be a lib core?

**Question.** The row of the card Lib "Acting on an element the UI itself owns: focus, scroll, selection,
measuring its own element — the UI's work, not lib's" made the reviewer report a lib core that scrolls the page to
the start of the element it is given, smooth unless the user asks for reduced motion, as the UI's work. Read
literally, the row leaves nothing that touches an element in lib.

**Context.** Found in a project that follows the plugin, on the rules of 0.4.0 (#128).

**Status.** answered

**Answer.** Yes, when it is a general ability over any element: it knows nothing of the app, which is what
`core/` is for. The call on the UI's own element — its focus, its selection, measuring it, finding it — stays in
the UI, and the UI passes the element to the core. The test is the card's own: the code could move to another
project as it is. Written into the card Lib, row "Acting on an element"; it narrows the same statement in Q65.
`search-results-and-scroll` holds a Presenter that calls such a core with its own list.

## Q76. Is a module that wraps a package a lib module?

**Question.** The card Lib made lib the place of the modules that hide an integration with anything outside the
app, the platform's API among them. The reviewer took any module that wraps a package — a password hash over the
runtime's crypto, request checks over a web framework — for a lib module and asked it for `index`, `core/` and
`adapters/`, though neither reaches anything outside the process.

**Context.** Split from #135, point 3 (#140). The other half of that point — where a module heavy with a
framework goes when it is neither lib nor simple enough for utils — stays in #135.

**Status.** answered

**Answer.** No. An integration reaches outside the process: the platform's devices and storage, the app's server,
an outside service. Code that only computes in the process is not lib, whatever package it wraps, the runtime's
own included. Written into the card Lib, **Place.** — "outside the app" is now "outside the process" — and into
the card Utils, row "Code that reaches the world outside": wrapping a package is not reaching it.
`note-and-checksum` holds a function of utils that hashes a text over the runtime's crypto. Later reworked (#157,
Q91): such code is a lib module that reaches nothing outside.

## Q77. Is a schema built inline and used once a schema of its own?

**Question.** The addition of schemas gives every schema a file of its own with its inferred type, and did not say
whether a schema built in a call and used there once is one. The reviewer met three shapes and called each a
judgement: one derived from another schema — a field left out, picked, added or made optional — checked once in a
body; a combinator over one, an array of it, passed once as an argument; a primitive, the schema of an answer with no
body, passed the same way.

**Context.** Found in a project that follows the plugin, on the rules of 0.4.0 (#129).

**Status.** answered

**Answer.** No: it is part of that call, whatever its shape. It becomes a schema of its own, with a file and its
inferred type, once it gets a name, a second user or a type — a type written by hand for its result counts, for it
is the inferred one written twice. Written into the addition of schemas, a row beside "A schema"; the row "Where
the file lies" was shortened to make room, with no change of meaning. `event-form-checks` holds the three shapes.

## Q78. Does every schema need its inferred type?

**Question.** The addition of schemas declares the type inferred from a schema in the schema's file, and the
reviewer reported a schema with no such type, unsure itself. A schema a server handler only checks a request by has
no file that names the type: the framework gives it where the checked value is read.

**Context.** Split from #135, point 4 (#141).

**Status.** answered

**Answer.** No. The inferred type is part of the schema's API only once a file names it, and then it is declared in
the schema's file as before; a schema no file takes a type from needs none, and its lack is not a finding. Written
into the addition of schemas, row "A schema". `nickname-and-comment-fields` and `sign-up-help-panel-and-notices`
hold schemas with no inferred type; `tickets-server` holds one whose type a task names.

## Q79. May the module of the app's server keep the session's token and refresh?

**Question.** The card Lib kept the session out of the module of the app's own server: a step that reads a store
or calls a task — refreshing a session on a refused request — stayed with the tasks, which passed the token in.
Every task of the user then had to remember a wrapper, and two requests refused at once each sent a refresh, for
the wrapper had no place to keep the one that runs. A project chose another design: a task gives the module the
session once on start, as functions — a read of the token and a refresh; the core reads the token at each request
and shares one running refresh. The reviewer reported every part of it: the setup as "not a request function",
the start file that calls a task of the app's tasks folder, and the function that sends the refresh request and
turns a refused token into nothing, which the core runs, as the app's knowledge in `core/`.

**Context.** Found in a project that follows the plugin, on the rules of 0.4.0 (#130). A changed decision of
0.4.0, not a wording fix. The point of one lib module that calls the server module is Q73.

**Status.** answered

**Answer.** Yes. Any lib module may be set up on start by a task of the app's tasks folder, with functions of the
app; it still imports no store and no task. The server module, given the session that way, reads the token at
each request and keeps one running refresh, a state of the module. The start file may call such a task. A step
the core runs that knows one endpoint's answer comes to the core as a function — an argument or a part of the
setup — and lies with the one that passes it, an adapter or a task: it cannot be an adapter the core imports.
Written into the card Lib — the row "The module of the app's own server", two new rows and the row "State that
outlives a call" — and into the card of a unit, row "The start file". `profile-session-and-analytics` holds the
design, beside a core of another module that imports a store.

## Q80. Where does a function's full type lie when another type is built from it?

**Question.** A type was at once the full type of a function — the one that sends the refresh request — and the
type that the type of a module's setup, in the same file, is built from. The card Type has a row for each: the
type of a function's parameters or result is declared in the function's file, and a type another type of the same
file is built from stays with it. The reviewer could not say which row wins.

**Context.** Found in a project that follows the plugin, on the rules of 0.4.0 (#130).

**Status.** answered

**Answer.** The type built from it. It is the type of a callback, part of the API of the one that receives it; the
function that fills it is only its user. Written into the card Type, row "The type of a function's parameters or
result". `profile-session-and-analytics` holds the type of the refresh request next to the type of the setup.

## Q81. Is a general ability in the core of a subject's module a lib module of its own?

**Question.** A module of feature flags held in its core a value polled while the page is visible, with nothing of
the flags in it, and a function that compares two objects. The card Lib met it as a core — "it could move to
another project as it is" — and the reviewer found nothing. The owner moved the polling to a lib module of its
own, and the flags module became adapters over it; the comparison went to utils.

**Context.** Found in a project that follows the plugin, on the rules of 0.4.0 (#132). A new rule.

**Status.** answered

**Answer.** A core with no name, type or value of its module's subject, that does not reach that subject either,
is a lib module of its own, and the subject's module is adapters over it; a function of it that reaches nothing
outside is utils. A **warning**, not a violation: how much of a subject a core holds is a judgement of degree. A
request to the server a module is of reaches its subject, and stays its core. Written into the card Lib, a new row
after `core/`. `flags-theme-and-position` holds the polling and the comparison in the core of a module of flags.
Later reworked (#157, Q91): the comparison is a lib module of its own.

## Q82. May an adapter reach the platform itself?

**Question.** An adapter of a subject's module read the platform's storage directly, with the key and the check of
the value. The reviewer called it a judgement: the card Lib does not say an adapter may never reach outside. The
owner moved the access to the storage to a lib module of its own, and the adapter kept only the key, the check and
the defaults.

**Context.** Found in a project that follows the plugin, on the rules of 0.4.0 (#132). A new rule.

**Status.** answered

**Answer.** No. Only a core reaches outside — of the adapter's own module, or of another lib module through its
`index`; an adapter that does it is a violation, as code outside lib that does it is. A general ability found in an
adapter goes the way of Q81: a core of a module of its own. Written into the card Lib, row "Reaching outside", and
into its Bad example. `flags-theme-and-position` holds an adapter of a module of the theme that reads the storage
itself.

## Q83. Is an inner function with a timer of its own a second thing in a file?

**Question.** One call held the subscribers and the value, and also a timer with the page's visibility, as inner
functions. The reviewer passed it: a function inside a body that closes over values of its call is not a second
thing. The owner split it into two functions, each in a file of its own; the complaint was not the length but two
things in one file.

**Context.** Found in a project that follows the plugin, on the rules of 0.4.0 (#132). A new rule; #136 settles
the other half of what a second thing is.

**Status.** answered

**Answer.** Yes, when the inner function has its own state and lifecycle — a timer, a listener — and could take
what it needs from the outer call as arguments: it is a concern of its own, as the card Stateful logic says of two
concerns in one piece. A violation. An inner function that only closes over values of its call, with no lifecycle
of its own, is still part of it. Written into the card of a unit, row "A second thing in a file".
`flags-theme-and-position` holds a core of a module of the position with such a function beside one that only sets
the value. Later reversed (#164): with one user it may lie in its user's file (Q99).

## Q84. Is a function used as the value of one option a second thing in a file?

**Question.** A task took an optional callback, `present`, whose default was a function named beside the task in
its file — a fixed way to put the change into the store at once, typed by the option's type. The reviewer reported
it as a second thing in the file, and called it a judgement: a constant runs nothing, and the function closed over
nothing of a call. In another file a function named beside a hook was passed as the `load` option of a polling
call: a finding when named, no finding when the same body was written inline. The owner keeps both functions in
their files.

**Context.** Found in a project that follows the plugin, on the rules of 0.4.0 (#136). A new rule, the other half
of Q83.

**Status.** answered

**Answer.** It is part of the file's one thing, whether written inline or named in the file: a function with no
other user that is the value of one option — a default of the thing's own option, or an option of a call it
makes. It is no constant — it runs — but it is no second thing either: a name that helps the reader does not change
what the code is. It becomes a second thing with a second user — another file that imports it — or with a concern
of its own, the line Q83 draws: its own state and lifecycle, a timer or a listener. Written into the card of a
unit, row "A second thing in a file"; the card Type and law 5 are unchanged. `orders-invoices-cart-and-flags`
holds such a default named and inline, a load function named beside a hook, and a default that a second task
imports.

## Q85. May an effect run a task when a value from outside the app changes?

**Question.** The card of a task forbade every effect that watches a value and calls a task. Two effects had no
handler of the app where the change happens: an admin page that checks a token read from the hash of its link,
again when another link opens in the same tab, and a page of results that asks the first page again in a new size
when a feature flag that lib polls from the server changes. The owner keeps both.

**Context.** Found in a project that follows the plugin, on the rules of 0.4.0 (#134). A changed decision of the
card of a task.

**Status.** answered

**Answer.** It is told by where the value comes from. The rule is about the app's own cycles: state, props or a
store value that a handler of the app changed — or a task wrote — watched to run the next task; that handler calls
the task, and an effect on such a value stays a violation. A prop that changes while the unit stays mounted is the
app's own data too, and the advice of a `key` from the parent stands. A value from outside the app — the address
(a param, the query, the hash), a value a lib adapter keeps up to date (a feature flag, a server event) — changes
with no handler of the app, so an effect on it that runs a task is allowed. Writing state into the address is
navigation, the Presenter's; the handler that writes the address does not call the task the effect on it runs.
Written into the card of a task, rows "Who calls it" and "An effect or stateful logic that calls a task when a
value changes", its React file, row "An effect that watches" and its Good example, and the card Lib, row "Who calls
it". `catalog-admin-and-wishlist` holds an effect on a flag and one on the hash, left alone, and one on a store
value a task wrote, a violation.

## Q86. May an option of a task name who calls it?

**Question.** A task that loads a list was called from three places, each wanting another behaviour on a failure
and for a late answer. One version replaced two flags with one option whose values named the callers
(`scenario: "browse"`, `scenario: "redesign"`). The reviewer passed it; the owner refused it and kept options
named by what the task does (`onFailure: "keepShown"`).

**Context.** Found in a project that follows the plugin, on the rules of 0.4.0 (#137). A new rule.

**Status.** answered

**Answer.** No. Code does not know its callers: with an option that names them, the task bends to its consumers,
and a new caller changes the task. An option or a prop is named by what the code does; a name or a value of it
that holds a caller's name, a screen or a scenario is a violation, and the reviewer says so in the finding when the
call is a judgement. The same holds for all code with callers — a task, a lib module, a ui-kit component — so it is
stated once, in law 4 of the model, next to "Lib is called by meaning", and no card repeats it. The finding is on
the code that declares the option; a caller that passes such a value only follows it. The reviewer needs no new
text: it reports what a rule text calls a violation, and says when the call is a judgement.
`shows-genres-news-and-home-feed` holds a task with such an option, a violation, and one whose option names what a
failure does, left alone.

## Q87. Where does a handler that sibling child units share lie?

**Question.** Several child units of one parent — the rows of a list of settings, one per kind — each save a value
by the same handler: it calls a task and shows a message of the ui-kit on a failure. The parent's root holds only
its entry, types and constants; the card Presenter let a parent hand a child no handler; the app's logic folder may
not import the ui-kit; a logic folder is never shared. The only way left was a copy in each child. The owner kept
the handler in the parent's logic folder and handed it down as a prop, and the reviewer reported it on every run.
Its type had no place either: declared in a child's Presenter, the parent's logic file would import the child's
entry.

**Context.** Found in a project that follows the plugin, on the rules of 0.4.0 (#133). A changed decision of the
card Presenter.

**Status.** answered

**Answer.** The parent hands it down. A handler that two or more child units share and that does more than call a
task lies in the parent's logic folder, and the parent's Presenter returns it for the View to pass as a prop; no new
shared place is made. Its type lies in the parent's types file, which the children import as a types file of a
level above, so no logic file imports a child's entry. A handler that only calls a task stays a violation: the
child calls the task in its own Presenter. Written into the card Presenter, row "The props a parent gives its child
unit", and the card Type, row "A props type". Law 3 and the card of a unit need no change: the handler's one user is
the parent's Presenter, which imports it, and the children only get it. `settings-flags-and-account-card` holds such
a handler and its type, left alone, and a handler that only calls a task handed to a child, a violation.

## Q88. What does a server's handler decide, where does the type a middleware sets lie, and where does a module heavy with a framework go?

**Question.** Three points from bringing a server in line with the rules. A handler of one URL resets a value when
a query field is missing and sets it otherwise: two tasks, one chosen by the handler, and the reviewer reported an
order of business steps. The type of what a middleware puts on the request, read by the routes of two units, was
asked for in the app's types folder on one run and accepted in the middleware's file on another. A middleware over
a web framework and a schema library is not lib — it reaches nothing outside — and was taken for too heavy for
utils.

**Context.** Found in a project that follows the plugin, on the rules of 0.4.0 (#135). Decided by the owner.

**Status.** answered

**Answer.** The choice made by what the request holds — which field came, which method — is the handler's
routing: it only routes one URL to writes other routes already have, and a condition on the data stays what joins
tasks into a task. Written into the row "An order of business steps in a handler" of the addition of an app with
no UI. The type a middleware sets is its result: declared in its file, however many units read it — the row "The
type of a function's parameters or result" of the card Type, and the task addition of an app with no UI. The
weight of a package has no test, and "utils is for simple code" is not a rule: code that wraps a package and
reaches nothing outside is placed by its kind — a middleware is a task, the rest is utils. Written into the card
Utils and the task addition. `flags-and-favorites-server` holds the routing handler, the middleware's type and a
middleware over the framework and a schema library, left alone, and a handler that joins two tasks by a condition
on the app's data, a violation. Later reworked (#157, Q91): "the rest" is a lib module.

## Q89. Where does a type derived from a constant lie, and where does a union of the result types of several functions?

**Question.** Two judgement calls the reviewer made on a shared package and said so in its report. The type of
a registry's keys, derived from the registry and declared next to it, has one user file: read as a plain type, it
would have to move there. A union of the result types of three sibling functions is the result type of none of
them, so no row of the card Type gave it a home. A third point, whether a constant object that groups plain
functions can be an entry, is no longer in the code where it was found.

**Context.** Found in a project that follows the plugin, on the rules of 0.3.4, and checked against the cards of
0.4.0 (#127). Decided by the owner.

**Status.** answered

**Answer.** A type derived from a constant — the type of its keys, of its elements — is part of the constant's
API, as the type of a function's parameters is of the function's: it lies with the constant, however many files
use it. A union of the result types of several functions is the API of none of them: a plain type, placed by its
users — in its one user file, or in the types file when there are more. Written into the card Type, a row of its
own and the row "The type of a function's parameters or result"; law 5 needs no change. The third point is left
open until it comes up again. `status-legend-fields-and-badges` holds the type of a constant's keys beside the
constant and a union in a types file with two users, left alone, and a union declared in the file of one of its
functions with one other user, a violation.

## Q90. Where does a UI app's route table lie, with its loaders, guards and layout?

**Question.** A data router ties each page to a loader, or to a guard that reads the session store and redirects a
signed-in user. Every place the table could go broke a rule: the root View may not import a function of its logic
folder, the root Presenter may not import the pages, the start file may not import them either, and the units
over every page hold links, so they render inside the router and need a parent there. An app with no UI had an
answer — an entry that builds the routes of its child units — and the UI side had none.

**Context.** Found in a project that follows the plugin, on the rules of 0.3.4, and still open in 0.4.0 (#124).
Decided by the owner at the plan of 0.4.2.

**Status.** answered

**Answer.** The route table is the root entry, as a server's entry is. The model says that a root level that
builds the routes has an entry that gives the unit to its users, of no kind of its own. The card of a unit, row
"The root level", says that such an entry has no Presenter and imports the pages and their layout — child units
— and the loaders and guards of the routes, parts in its logic folder that import tasks, stores, plain functions
and types; no file lies beside the start file for it. The React file of the card names the data router: `App.tsx`
builds it and renders `<RouterProvider>`, a guard is a `loader` that returns `redirect()`, and the layout, the
root route's `element`, holds `<Outlet />` and the units over every page as its child units. The core names no
router. `orders-sign-in-and-nav-bar` holds such a route table, with a loader and a guard, left alone.

## Q91. Is utils a place of its own, beside lib?

**Question.** The base had two places for code that is not a component: utils, which knows neither the app nor
the world outside, and lib, the modules that hide an integration. The line between them moved with the
implementation: date formatting is pure today and wraps a date package tomorrow, and a helper that gains a storage
read changes its place and every import of it. Where does such code lie, and what may import it?

**Context.** #157. Decided by the owner. It reworks Q76, Q81 and Q88: what they sent to utils now lies in lib.

**Status.** answered

**Answer.** No: there is no utils place. Everything that lay in utils is a lib module by subject — `lib/dates`,
`lib/debounce` beside `lib/api` — and its callers import its `index` and do not learn whether it reaches outside,
wraps a package or only computes. Reaching outside the process happens only in a core. A module may have `core/`
and `adapters/`, neither required; one that reaches nothing outside may be `index` and files of one kind. The cases
of the card Utils that still hold moved to the card Lib — no import of the app, no dependency by key, no knowledge
of the app by meaning outside `adapters/`, no store, a type exported by its file, stateful logic that takes the
task as an argument — and the card Utils is removed. The ui-kit and types import only lib modules that reach
nothing outside; so do the stores, which did not import lib before, and every other row that ended at utils ends
at lib. A `utils` key of the config, at the top level or in an app, is a config error that names `lib`. The shared
package counts as the types or lib of the app that imports it. Written into `references/model.md`, the cards Lib,
The ui-kit and The app's logic folder, `references/config.md`, the addition of several apps and the session-start
hook; the fixtures of the evals moved their `utils/` into lib modules. Later relaxed (#163): the kinds of a
module that reaches nothing outside are examples — plain functions, stateful logic, error classes such as the
`NotFoundError` of the addition of an app with no UI — and any other kind is allowed; it is still one kind, and a
module of two kinds has `core/` and `adapters/`. `tickets-server` holds such a module of error classes, clean.
Later narrowed (#183, Q108): a module that only computes is a lib module only when lib or the ui-kit uses it.

## Q92. May small functions stay in the file of the function that uses them?

**Question.** Law 5 made every second function in a file a violation, with two exceptions — a store's own reads
and a function with no state of its own that closes over its call or is an option's value. A task's
`buildRequestParams` and `normalizeAnswer` each became a file of three lines whose only reader is the file next to
it. Where does a small function with one user lie, and when are several functions one thing?

**Context.** #158. Decided by the owner. It reworks Q59 and Q84: what they allowed only inside a body or as an
option's value is now allowed for any plain function with no other user. Q83 stays.

**Status.** answered

**Answer.** A plain function with no other user is part of the thing that uses it, above it or inside it, while
the file stays within `maxFileLines`; a file past the limit moves its functions out, and the thing becomes an
entry folder with its parts beside it — flat in a tasks folder. Functions of one purpose — the get and the set of
one value — are one thing, in a file named by their common noun. Still a second thing: a function another file
imports that is not what the file is named for, a file of unrelated functions (`helpers`), a function with its
own state and lifecycle, and a second View, Presenter, piece of stateful logic, task, store or schema — a second
component is a child unit, a second hook a piece of stateful logic of its own. It holds for every kind of file,
unless another part of the rules says otherwise: a View still computes nothing, a constants file holds no
function. The rule allows; it does not require: a part that lies beside its entry stays right. Written into law 5
of `references/model.md` and the card of a unit — the row "A second thing in a file", two rows for a plain
function with no other user and for functions of one purpose, the row of a file over `maxFileLines`, and the Good
and Bad examples. The reviewer agent states no such rule and is unchanged. `quiz-page-size-reports-and-invites`
holds such a task and such a pair, a file of unrelated functions and a task whose functions take it past the
limit; `four-small-units` and `toolbar-about-and-notes` changed with it. Later reworded (#170): the get and
the set may share a file, and files split by role are as valid (Q100).

## Q93. May a request to the app's server lie in the file of the task that calls it?

**Question.** The card Lib said the module of the app's own server is functions, one per request, called by tasks.
A team may prefer a request with one caller to live with its task, so that deleting the task deletes the request.
Is a function of one request above its task allowed, and what stays in lib?

**Context.** #156. Decided by the owner. It builds on Q92: a function only its thing uses is part of that thing.

**Status.** answered

**Answer.** Both are allowed, free per request, with no key of the config. A function per request in `adapters/`
of the server's module fits a request with many callers; a function of a request with one caller may instead lie
above its task, over the core's `request` imported from the module's `index`, which then exports it. Only the
endpoint, the params and the answer's shape move: the core — the token, a refresh, a retry — stays in lib either
way, and a request function that reaches the network itself is still a violation, as reaching outside outside a
core is. Such a function is part of the task, as a plain function only it uses, by law 5; law 5 itself is
unchanged. Written into the row of the server's module and the Good example of the card Lib, and into a row of
the card Task. The reviewer agent states no such rule and is unchanged. `reviews-ratings-and-comments` holds such a
task, two tasks over one adapter, and a request above its task that calls `fetch` itself.

## Q94. May an entry folder's entry be named `index`?

**Question.** Law 2 fixed an entry's name by the folder's type: a unit and an entry folder — the file named as the
folder; a closed store and a lib module — `index`. For an entry folder — a logic file, a task or a store with
parts only it uses — both `loadBooks/loadBooks` and `loadBooks/index` are common and clear. Is `index` allowed
there?

**Context.** #160. Decided by the owner. It leaves Q23 and Q29 as they are: what an entry folder holds and who
imports it do not change. Configurable file names are #10; entry folders inside a lib module's `adapters/` are
#153.

**Status.** answered

**Answer.** Both names are allowed for an entry folder's entry, side by side in one project, with no key of the
config. A folder with both files has two entries and is a violation; from outside only the entry is imported. The
choice does not open for a unit: its entry is still the file named as its folder. A closed store and a lib module
keep `index`. Written into law 2 of `references/model.md` and the card of a unit — the row of an entry folder and
the Good and Bad examples. The reviewer agent and the session-start hook state no entry's name and are unchanged.
`book-list-tags-cart-and-footer` holds an entry folder with each name, one with both, and a unit whose entry is
named `index`.

## Q95. May a unit keep its plain functions in a folder of their own?

**Question.** A unit with many small plain functions has them flat in its logic folder, mixed with the Presenter
and stateful logic. May they lie in a folder of their own inside the logic folder, and what may that folder hold?

**Context.** #159. Decided by the owner. After Q91 there is no `utils` place, so a `utils/` folder inside a
logic folder is not confused with it.

**Status.** answered

**Answer.** A plain functions folder inside the logic folder is allowed and optional, by default `utils/`, set by
`folders.utils`. It holds the unit's plain functions only, each a file or an entry folder; no stateful logic, task
or store. One unit uses one layout — all its plain functions flat or all in the folder — and different units may
choose differently; flat stays valid, and the reviewer asks no project to switch. The folder is never shared: a
function another unit needs moves by law 3. The plain functions only the unit's tasks use stay in the tasks folder.
Any other folder named by the kind of code inside a logic folder (`hooks/`, `helpers/`) is a violation. The key is
`folders.utils`, named as its default as the other keys of `folders` are; the top-level and per-app `utils` key
stays a config error that names `lib`, and `config.md` says the two are different keys. Written into the place and
the row of the logic folder of the card of a unit, with a Bad example, and into the Good example of the card Plain
function; `SKILL.md`, `config.md` and the README name the key. The session-start hook accepts the key and names the
folder. The reviewer agent needs no change: what a text calls allowed is not a finding. The row on folder names
of the card The app's logic folder repeated the model and is removed. `price-list-and-tag-filter` holds both
layouts, clean; `search-box-reviews-and-cart-badge` holds a unit with both layouts at once, a `hooks/` folder in a
logic folder and stateful logic in the folder. Later changed (#164): the default is `_utils/` (Q99).

## Q96. May a unit that renders nothing hand the app's data to a lib module?

**Question.** The card Lib named one way for a module to get the app's data — an access token, the current user:
a task of the app's tasks folder sets the module up on start with functions of the app, and the core reads the
value when it needs it. Another common design is a listener: a unit of the app that renders nothing
(`TokenListener`) subscribes to the store and, in an effect, pushes the value into the module through a setter
(`setAccessToken(token)`). The reviewer would likely report it: an effect on a store value that calls lib, and a
module set up outside a start task. Is it allowed, and how does a value the module changes itself — a refreshed
token — get back to the app?

**Context.** #155. Decided by the owner. It builds on Q79: the module keeps the session in its core and imports
no store and no task.

**Status.** answered

**Answer.** Both ways are allowed: the start task stays recommended, the listener is an allowed alternative. The
listener is a unit — a View and a Presenter — whose View shows nothing; its Presenter's effect only hands the
store value to the module's setter, and the module keeps it in its core. A value the module changes itself
returns to the app through a callback the app passed in — a store action, or a function of a start task. Lib
still imports no store and no task. The effect is allowed because it calls no task: the rule against an effect
that watches the app's own data is about calling a task. It belongs in a unit of its own, not in the Presenter of
a unit that shows something, so the store's changes re-render only the listener — advice, not checked. Written
into the card Lib — the row of the app's data a module needs, which replaces the row of a module set up on start
— the row of its own Presenter of the card View, and a row of the React stack's Task. The card of a unit needs no
change: the listener is a child unit as any other. The reviewer agent states no such rule and is unchanged.
`token-listener-header-and-orders` holds a listener with an empty View beside two plain units, clean.

## Q97. What do the cards say of nine cases they left open?

**Question.** A project's tasks met nine cases the cards did not settle: a lib function that only acts on the
platform and returns nothing, such as taking a screen wake lock; a function that keeps a listener with no
stateful logic, which the React file called stateful logic and the card Lib let lie in a core; a unit's style
file at its root, where law 1 lets nothing else lie; reading the device clock; a ui-kit component that reads
style variables with fallbacks of its own, set by the app; a theme token named by a domain; shared logic that
builds a ui-kit prop and may not import its type; an entry folder inside `adapters/`; and a value the Presenter
read from a store that the View passes to a child that only shows it.

**Context.** #153. Decided by the owner. After Q91 (lib) and Q94 (an entry folder's entry).

**Status.** answered

**Answer.** An act on the platform that returns nothing is called through an adapter of stateful logic when it
is tied to a screen's lifetime, and by a task when it is a one-off action. A subscription free of the UI
framework lies in the module's `core/`, and the stateful logic over it is its adapter; the React file of
Stateful logic points at Lib instead of calling such a function stateful logic. The View's style file beside it
at the unit's root is part of the View. Reading the device clock is not reaching outside; a ticking timer is
stateful logic. A ui-kit component may read style variables with fallbacks of its own as a styling API when
they change only the look; a value that changes meaning or behaviour is a prop. A theme token is named by its
meaning of look; a domain-named token is advice to rename, not a violation. The app's logic folder may import
the types of the ui-kit: the row of logic in the model, the card The app's logic folder and the Imports of the
card The ui-kit say so. Law 2 holds inside `adapters/` too: a file there with parts only it uses is an entry
folder, a flat file stays fine until it has parts. A value the Presenter read from a store and the View passes
to a child with no Presenter is a plain data prop; only a View that reads a store itself is a violation. Rows
that repeated the model or another row were removed to make room: the card Lib's rows on a module named by the
kind of code and on imports between the core and the adapters, and the sentence on an import past `index`; the
card The ui-kit's row on a value from outside; the card The app's logic folder's rows on stateful logic that
runs a task and on a call of lib; the model's list of a unit's parts, which the map shows. The reviewer agent
and the session-start hook state none of these rules and are unchanged. The README says a session started on
an older version keeps loading it until restarted. `wake-lock-clock-and-forecast` and
`battery-storage-cards-and-tokens` hold the allowed cases, clean; `orientation-lock-and-hourly-forecast` holds
a one-off act called from a Presenter and an adapter's part lying flat. Later changed (#170): a part lying flat
in `adapters/` is allowed (Q100). Later changed (#181): the one-off act called from a Presenter, where a task
would only pass the call on, is allowed too (Q112).

## Q98. Where does a type derived from a constant lie when one file uses it, is a prop that names a place a caller, and how does a table show no part?

**Question.** A project's review met three cases the rules left open. A type derived from a constant, declared
in the one file that uses it and not exported, fit two rows of the card Type: "a type one file uses — in that
file" and "a type derived from a constant — it lies with the constant". A shared component took one prop that
says where it sits, a card or a list, and derived from it both its look and what a click does; law 4 was read as
a ban on it, and three props were proposed instead — a look and two flags — which together can be set to a
combination no place has. A View showed one of four state parts, or none while the list is on screen, by a
table whose row for the list was empty; the rules had no example of such a row.

**Context.** #152. Decided by the owner. Amends Q89: a type derived from a constant lies with the constant only
when other files import it.

**Status.** answered

**Answer.** A type derived from a constant that other files import is part of the constant's API and lies with
it; one that only the file declaring it uses stays in that file. Law 4 bans naming an option by its caller
(`fromTap`, `forCheckout`); a closed set of places a shared component supports, each with its own look and
behaviour, is a variant, not a caller — the model shows one as its Good example. In a table of parts, a key that
shows no part is an empty row: in React, a `null` row read as `{State && <State />}`, in the React stack's View.
Rows that repeated the model were removed to make room: the card Lib's on an import of the app, the card The
ui-kit's on where a component that knows the app goes and its sentence on a value from outside, the model's
sentence on types and logic going up the picture, and the React stack's words on where a `hooks/` folder is a
violation. The reviewer agent and the session-start hook state none of these rules and are unchanged.
`recipe-search-saved-and-save-toggle` holds the three cases, clean.

## Q99. May a part of any kind with one user lie in its user's file, is a store library's middleware reaching outside, and what is the default of `folders.utils`?

**Question.** A whole-app review met three cases. A named schema that one adapter uses, a step of a task above
its task, and — by Q83 — a timer or a listener inside its one user were each a second thing in a file, while a
type, a constant and a plain function with one user were not: the line ran by the kind of the part, not by its
users. A store wrapped in a middleware of its store library that keeps it in a storage was read as reaching
outside, which the card Lib puts only in a core. And the plain functions folder was `utils` by default, the one
part of a unit with no underscore, read in a config as the removed place `utils` coming back. Five other tasks
met a config that still had the removed `utils` key, noticed only by the reviewer.

**Context.** #164. Decided by the owner. It reworks Q83 and Q92 and the schemas of Q47; it changes the default of
Q95. Entry folders, optional or not, are #170.

**Status.** answered

**Answer.** One general case, with no exception by kind: a part with one user, not exported, may lie in its
user's file while the file stays small and readable — a plain function, a named schema, a step of a task, a timer
and a listener among them; past that it moves out beside its user. The rule allows and does not require. Still a
second thing: a second View, Presenter or store, which have places of their own in a unit; a second exported piece
of stateful logic, task or schema; a function another file imports that is not what the file is named for; a
file of unrelated functions. A schema that two or more files use keeps a file of its own. Written into law 5 of
`references/model.md`, which no longer says a schema takes a file of its own; the card of a unit — the row of a
part with one user, which replaces the row of a plain function with no other user, and the row "A second thing in
a file"; a row of the card Task; and the schemas addition, where one row replaces the rows of a schema built
inline and of a part of another schema. A middleware of the store library, `persist` included, is part of the
store: the library is the package that does the job, and wrapping `create` in it is not reaching outside —
a row of the Zustand stack's Store. The default of `folders.utils` is `_utils`, in `SKILL.md`, the
session-start hook, the README and the cards; no project relied on the old default, so there is no migration. The
removed `utils` key was a config error of the hook since Q91; the hook now puts config errors before the
resolved values and says to delete the key, and `config.md` says the removed key is the top-level or an app's
one. No budget is raised: the Zustand file lost two sentences that the cards View and Store state and a comment, and
`config.md` a line on a missing file that `SKILL.md` states. The reviewer agent states none of these rules and
is unchanged. The fixtures that changed: `docs/evals.md`, the last section.

## Q100. Is an entry folder required, does a folder with one export need an `index`, and what shape do the state, the adapters and the configuration of a lib module have?

**Question.** A review of a client lib module that keeps a queue and sends it in batches met seven cases. A plain
function with one user, lying flat beside it in a folder of the core, was reported: an entry folder was required
at any size, but in a tasks folder. A folder whose one export is the file named as the folder was asked for an
`index`. Law 5 — "the get and the set of one value are one thing" — was read as a requirement, and the reviewer
asked to merge a holder's reads and writes into one file. The state of the module had no shape in the rules: a
holder several files use, and one a single file uses. A component with an empty View that tracks a page view was
the module's own adapter, yet the `adapters/` row named stateful logic and functions only. What the app decides
and what the core does not know had no line. And the reviewer answered three cases differently on different runs:
the name of a read (`readDevice` or `getDeviceKind`), a one-user function beside its user, and where a schema
with one user lies in a core.

**Context.** #170. Decided by the owner. It reverses the entry folders required since #48 (Q23) and the row of
Q97 on a part in `adapters/`; it rewords law 5 of Q92 and builds on Q99. How deep a chain of one-user parts
nests is #168; a one-loader conversion adapter is #173.

**Status.** answered

**Answer.** An entry folder is an option, everywhere — a logic folder, a tasks folder, a lib module: a file's
parts may lie flat beside it, and code is grouped when a flat list stops reading well, which is the author's call
and never a finding. A folder that is used is still checked: one entry, no folder with only its entry, no part
used from outside. An entry folder's file named as the folder is imported by its path and needs no `index`; a
folder with several exports — a closed store, a lib module, a holder folder — keeps `index`. Law 5 allows: the
get and the set of one value may share a file named by their common noun, and files split by role — a holder,
its reads, its writes — are as valid. In a lib module, a holder of state with several user files may be a folder
as a closed store is — the holder, `reads`, `writes` and `index`, its only entry — and a holder with one user
file lies beside that file; the closed-store addition says it does not cover a lib module's state, so its own
checks — a read subscription beside each read function, the `InStore` ending — are not asked of it. The
`adapters/` folder holds concrete things fitted to a need the app has, a component — a View and a Presenter —
with no store and no task among them, never a wrapper no one asked for. What a core does not know comes through
its configuration or as an argument; the app hands in only its own functions, never one the module itself gave
it — an adapter that passes a step to its own core is not the app handing a function back, and stays allowed; a
decision of the app is a parameter or a prop, never a constant of lib. The three cases: a name no text sets is
not judged, and the reviewer agent says so; a one-user function beside its user is right, as it is in its user's
file or in an entry folder; a schema with one user lies in its user's file or beside it, in lib too — never in
the core's root for its own sake. Written into laws 2 and 5 of `references/model.md`; the card of a unit — the
row "An entry folder", which now points at law 2 for the entry's name, the row of a file over `maxFileLines`,
and the Good and Bad examples; the card Lib — the rows `adapters/`, "A file of a module with parts only it
uses", "What a core does not know", which takes in the row of a step that knows one endpoint's answer, and
"State that outlives a call", with a holder folder in the Good example; the closed-store addition; the schemas
addition; and the reviewer agent. Budgets, inside the total of what is read on every run: the model
1,316 → 1,327 and the card Lib 1,065 → 1,095, from the cards A unit 894 → 866 and The ui-kit 518 → 505, so the
group of places is 2,816 → 2,805. Removed to make room, each stated elsewhere: in the card Lib, "each a folder
with `index`, its only entry" (the model, law 2), "Lib imports no store and no task" (its own Imports), that a
value from outside needs no task and an effect on its change may call one (the model, law 4, and the card Task)
and the Bad line of a module named by the kind of code (the model); in the card of a unit, the name of an entry
folder's entry (law 2) and where the parts of a long file go (the row of a part with one user); in the reviewer
agent, three phrases that repeated their own sentence. The fixtures that changed: `docs/evals.md`, the last
section.

## Q101. Is a conversion that one loader calls a part of it or an adapter of its own, and where does a fixture that two test folders of one lib module use lie?

**Question.** A lib module's review met two cases. A conversion of the raw answer to the app's shape, called by
one loader of `adapters/`, read two ways in the card Lib: the row of a file's parts made it a part of the
loader, in the loader's entry folder; the `adapters/` row names a conversion among the adapters, which kept it a
file beside the loader. And a fixture used by a test in the tests folder of `adapters/` and by a test in the
tests folder of one adapter's entry folder had no stated place: the card of a unit said only that "shared
fixtures" are test infrastructure, beside the start file.

**Context.** #173. Builds on Q100: with entry folders an option, both layouts of the conversion are valid, and
only what the conversion is had to be said. The fixtures follow Q50.

**Status.** answered

**Answer.** A conversion only one loader calls is a part of that loader, as any one-user part is: in the
loader's file, flat beside it in `adapters/` or in its entry folder — none is a finding — and `index` does not
export it. It becomes an adapter of its own when a second file of the module or a caller of the module needs it.
A fixture that the tests of one unit or of one lib module use lies with those tests, in the lowest tests folder
that covers them — the tests folder of `adapters/` in the case above; the test infrastructure beside the start
file holds the runner's setup and the fixtures that units or lib modules share, as Q50 said. Written into the
card Lib — the row "A file of a module with parts only it uses" and a line of the Good example — and the card of
a unit — the rows "A test" and "The test infrastructure". No budget is raised. Removed to make room, each stated
elsewhere: in the card Lib, the examples of subjects in its Place (the model) and the reasons after two lines of
its Bad example (its Imports; the model's "adapters import the core, never the reverse"); in the card of a unit,
"each optional" (the model), "A store's own reads are part of the store" (the Kind of the card Store), "its
parts move out" (the row of a part with one user), and the Good example's "or index" (law 2) and "flat is fine"
(the line above it shows a flat part). The reviewer agent states neither case and is unchanged. No eval case
expects otherwise — the fixtures shared by two units' specs stay in the infrastructure folder, and a conversion
beside its one loader was already clean — so none was edited, and none was run.

## Q102. How does the `index` of a lib module re-export, and what form does advice the reviewer does not report have?

**Question.** The card Lib said that `index` re-exports what the module gives, and not how. When `index`
re-exports everything a file exports — `export *` in JavaScript — an export the file added for its neighbours
inside the module becomes part of the module's API unnoticed. Is that a finding, and how is a recommendation
written so that the reviewer does not report it?

**Context.** #178. The form is reused by #176, point 1. The rules already held advice in three wordings:
"advice, not checked" (the card Store, the closed-store addition, the React stack's Stateful logic),
"advice, not a violation" (the card The ui-kit) and "recommended: … Allowed: …" (the card Lib, for two valid
ways of one case).

**Status.** answered

**Answer.** It is advice, not a check: `index` names each thing it re-exports, so the API of the module is read
in one file and grows only on purpose. Re-exporting everything of a file stays allowed — where a file exports
one thing and the parts of a module import each other directly, it gives away nothing extra — and the reviewer
does not report it. The form of advice is the one most used already, not a new one: `advice, not checked: <the
better way>` at the end of the answer of the case it belongs to, naming the better way only. The reviewer agent
already says that what a text calls advice or "not checked" is not a finding, so it is unchanged; advice goes
under neither Findings nor Warnings. `docs/rule-format.md`, "Writing a text", now states the form. The two
other wordings stay as they are: each is read by the same sentence of the reviewer agent, and rewording them is
not this task. The advice is in the core card, in words — "by name, not everything a file exports" — as a
core text names no technology and re-exporting is no syntax of one language; `export *` is not written there,
and no stack file is added, since no stack of the plugin is a language. A closed store's `index` is not covered:
the closed-store addition has it re-export everything of `reads` and `writes`, which is that folder's rule.
Written into the card Lib, the row `index`. No budget is raised: the card stays at 1,095 words. Removed to make
room, each stated elsewhere: in its Good example, "returns the raw answer" after `request` (the row `core/`)
and "no business meaning" after the Presenter (the model, law 4); in its Bad example, "past index" (the model:
callers import a module's `index`). No eval case holds a lib module whose `index` re-exports everything of a
file, and advice changes no expected finding, so none was edited, and none was run.

## Q103. Is shared code whose users come in a later task a finding, and what holds for shared code no app uses yet?

**Question.** Two reviews of a shared package read the same rules two ways. A registry of schemas with no app
user yet — its users were the next two tasks of the same milestone — had no finding on one run and a finding by
law 3 on another, called "a judgement: no rule text covers zero users directly". A response schema that the
server checked by, and that the client was to read in a later task, was a finding until the caller told the
reviewer of the owner's decision. The several-apps addition named only shared code one app uses, and the
reviewer agent counted a planned user only when a later commit of the same task adds it: "A user of another
task does not count".

**Context.** #165, from a project that follows the plugin, on the rules of 0.5.1. Close to #176, point 2 — a
planned user inside one app — which is left to that task, and to #145, point 3.

**Status.** answered

**Answer.** A warning, when the caller names the task. A contract two apps share is known from both sides when
it is written, and its second side often comes in the next task, so moving it into one app and back is work for
nothing; yet a plan the reviewer cannot read is no user, so the caller names the later task — an issue, a
milestone — and the warning names the planned users, for the owner to decide. Shared code that no app uses is
treated as shared code one app uses: without a named task it is a violation, since nothing shows that two apps
need it; with one, it is the same warning, when the planned users make the place right — users in two apps, or
one whose type the other needs. The warning does not depend on the kind of code: a response schema with one
user today is the example of the row. Written into the several-apps addition, the row "Shared code one app uses,
or none", as a **warning**, which the reviewer agent puts under Warnings; its sentence on a planned user now
says that a user of another task counts only where a text says so, so inside an app code is still placed by
today's users and a later commit of the same task is still the only planned user. No budget is raised: the
addition stays at 351 words and the reviewer agent at 1,500. Removed from the addition to make room, each stated
elsewhere: "what two apps use goes to the shared package" (the model, law 3), "Find first which apps use it"
(the reviewer agent: "find its users in the whole project"), and in its Bad example "the shared package
importing an app" (the row on an import of an app) and "with no type client needs" (the row itself). No eval
case names a planned user to the reviewer — `polls-client-and-server` still expects its finding on a shared
function only the client uses — so none was edited, and none was run.

## Q104. How does a chain of one-user parts lie, may a part be exported only for a test, and is a script another tool runs a file of the app?

**Question.** A review of a lib module left three cases open. A loader's conversion had a part of its own — a
chain of three files, each the only user of the next: the reviewer asked for an entry folder for the new part,
while the two files above it lay flat. A part kept in its user's file had to be "not exported", and the rules
did not say whether an export that only a test imports counts. And a script in an app's package that another
tool runs, outside the source folder, writes a shape the app reads, yet is no start file, no place and no test
infrastructure: the reviewer left it unchecked and called that a gap.

**Context.** #168. No owner's answer: decided by the nearest cases the rules already settle. The nesting follows
from Q100; the export, from law 3 and the row "A test"; the script, from Q50 and Q61's "files of no app". The
script is also #161, point 1; a tool's config as a user of shared code is #171 and is not decided here.

**Status.** answered

**Answer.** A chain lies as each of its files chooses: an entry folder is chosen per file, so a part's own parts
lie flat beside it or in its entry folder, at any depth, and one link does not decide the next. Three files flat
in one folder, the same three in the first one's entry folder, and an entry folder inside an entry folder are
all right; none is asked for, and what an entry folder that exists must hold is unchanged. An export only for a
test is allowed: law 3 counts a test as no user and the row "A test" does not check a test's imports, so the
part still has one user and is not a second thing in its file. A project's own code style may forbid such an
export; then the part takes a file beside its user, which the rules allow as well. A script another tool runs
is outside the rules: it lies outside the root level and the places, belongs to no app and is not checked — as
a file of no app already was, now said in words. No place and no row of imports is added for it: a second
program beside an app is met in few projects, and law 4 already stops app code from importing a file that is in
no row. Written into the card of a unit — the rows "An entry folder" and "A part with one user", and a line of
the Good example — and `SKILL.md`, after the sentence that says what a file of an app is. The model, the card
Lib, whose row of parts points at the card of a unit, and the reviewer agent, which already names an unlisted
file in its report, are unchanged. No budget is raised: the card of a unit stays at 866 words and `SKILL.md` at
825. Removed to make room, each stated elsewhere: in the card of a unit, "code another unit needs moves where
law 3 says" (law 3: "a logic folder is never shared"), "the nearest folder that covers its users" (law 3, now
named), that the start file lies beside the root level's folder (the model's map; `SKILL.md`) and the Good
example's "its entry" (the line above it); in `SKILL.md`, "The rules name each folder by its default; in a
project, use the configured name" (the first lines of the model). No eval case holds an export that only a test
imports, a file of the fixture outside its source folder, or a finding for a part of a part lying flat, so none
was edited, and none was run.

## Q105. Does a subject's lib module build on the general module that feeds it, or does the app connect the two?

**Question.** The card Lib said of a core with nothing of its module's subject — polling while the page is
visible, in a module of feature flags — "a lib module of its own, the subject's module adapters over it".
Followed as written, the subject's module imports the general one and takes a polling interval in its setup:
the way its values are delivered is part of it, and replacing polling with a push from the server means
rewriting it. Is such an import a warning, or only not the recommended form? And does the Good example show the
three parts — the server's module, the delivery, the subject?

**Context.** #177. The direction is the owner's, in the issue: the two modules stay independent and the app
connects them, in the place that already hands a module the app's data. The two questions were left open and
are decided here by the nearest cases. It rewords the answer of Q81 and one sentence of Q100.

**Status.** answered

**Answer.** The general ability is a lib module of its own, a **warning** as before. The subject's module does
not import it: it exposes a function that takes new values, and a task of the app's tasks folder, called by the
start file, connects the two — it runs the delivery with the request of the server's module and hands each
answer to that function. Replacing the delivery then changes the task only. This is advice in the form of Q102,
`advice, not checked`, at the end of the row of the warning — not a second warning: the model's table of
places lets lib import lib, the row of the server's module has a lib module call it, and whether one module
"feeds" another or is only used by it is a judgement no check of imports settles. So an import of the general
module by the subject's module stays allowed, and the reviewer reports nothing of it, under Findings or
Warnings; the reviewer agent is unchanged. When the delivery should run only while the values have readers, the
subject's module tells the app through a callback the app passed in — the row "The app's data a module needs"
already says so of a value the module changes, and no text is added. The Good example shows the three parts:
the server's module was there, so it gains two lines of modules — `polling/`, which `flags/` does not
import, and `flags/` with `setFlags` — and the task `watchFlags`. The Bad example is unchanged: the import
is no violation. The connecting task hands a function of one module to another, which the sentence of Q100 —
"the app hands in only its own functions, never one of the module's" — read as forbidden; it now says what
Q100 meant: "the app hands in no function of the module itself". The card Task is unchanged: its row "Who
calls it" names the start file, and the table of places lets a task import lib. Written into the card Lib —
the row of a core with nothing of its subject, the row "What a core does not know" and the Good example. No
budget is raised: the card stays at 1,095 words. Removed to make room, each stated elsewhere: in its Place,
"beside the root level" (the model's map); in its rows, "neither required" (the model: a module may have
`core/` and `adapters/`), "general abilities" and "concrete things" (the model's line of lib), "through
`index`" (law 2), "fit for a request with many callers" (the same row: "or, with one caller"), "Only the
endpoint, the params and the answer's shape move; the core stays" (the same row: the request lies over
`request`), and "in an adapter or outside lib", now "elsewhere"; in its Good example, the files of the holder
folder (the row "State that outlives a call"); in its Bad example, "an adapter reaching outside" (the row
"Reaching outside"). One rubric of `flags-theme-and-position` named the old answer and was edited
(`docs/evals.md`, the last section); no case was run.

## Q106. Is a named function above the Presenter a rule or advice, may the app's folders hold a one-user task and store that mirror a sibling, and is a router's redirect component markup?

**Question.** Three cases from one review. A Presenter returned a field that held a condition and a
transformation in one line — a list mapped when it has items, else none: the owner prefers a small named
function above the Presenter that returns early, and asked that this be a hint for whoever writes the code, not
something the reviewer reports. A task and the store it writes had one unit user and lay in the app's tasks and
stores folders, beside a task and a store of the same shape that have two users; the reviewer warned by law 3,
and the owner kept them there, the second user being only planned. And a View returned the router's redirect
component when the id of the address is unknown, the Presenter deciding that and building the address: the React
stack did not say whether that is markup or an effect of the Presenter.

**Context.** #176. No owner's answer to the two open questions: decided by the owner's words in the issue and by
the nearest cases. Point 1 uses the form of Q102. Point 2 is the case Q103 left to this task — a planned user
inside one app. Point 4 of the issue, the empty row of a table of components, is in the rules since Q98.

**Status.** answered

**Answer.** The named function is advice, in the form of Q102: the row "A value that may be absent" of the card
Presenter ends with `advice, not checked` — a value that a transformation builds is built in a named function
above the Presenter. The other way stays allowed: a short choice of plain values inline, as in the card's Good
example, and the inline line the owner rewrote too; the reviewer reports neither. The row "A part with one
user" of the card of a unit already lets such a function lie in the Presenter's file, so the advice only says
when to prefer one. The core card names no syntax, and the React file is unchanged.

A one-user task and its store in the app's folders are a **warning** when the caller names the later task that
adds the second user, and a violation of law 3 as before when no one does. The reviewer agent already turned a
placement into a warning for a user that a later commit of the same task adds, and Q103 did the same for the
shared package and a later task; the sentence now covers a later task everywhere, so no new kind of warning is
added. The reason is that of Q103: moving a task and its store into a unit and back in the next task is work for
nothing, yet a plan the reviewer cannot read is no user, so the caller names it and the warning names the
planned user, for the owner to decide. Mirroring a sibling is no user: with no planned user named, the pair lies
with its one user — the unit's tasks folder and the level's stores folder, where the task still writes the
status and the handle of the latest call — or the project writes an exception, which the reviewer already
honours. A child unit that calls the task itself is a second user by law 3, and then the app's folders are
right with no warning. The row of the several-apps addition stays: it adds what a planned user must be for
shared code, and shared code no app uses.

The router's redirect component is markup: a component the View renders by a ready address that is there or
not, as it renders any part by a ready value; a View already holds the router's links and outlet. What decides
the redirect and builds the address is the Presenter's — a comparison or an address built in the View is a
computation as anywhere. A redirect after a task stays the Presenter's call (the React file of Task), and a
guard of a route stays a loader (the React file of A unit); neither changes. Written into the React file of
View, the row "Markup, in JSX".

Budgets, inside the group of kinds and the total of what is read on every run: the card Presenter 419 → 425,
from the cards Task 479 → 476, Stateful logic 346 → 344 and Plain function 383 → 382, each under its budget.
Removed to make room, each stated elsewhere: in the card Presenter, "not a violation" after the warning (the
reviewer agent) and the reason of the flag in its Bad example (the row "A value that may be absent"); in the
React file of View, "The rows below say how the cases of the card look in it", which states no rule; in the
reviewer agent, "One of another task counts only where a text says so", now replaced. No eval case holds a
redirect component in a View or names a planned user to the reviewer, and advice changes no expected finding —
a one-user task or store in the app's folders, with no later task named, is still the finding its case expects
— so none was edited, and none was run.

## Q107. Is a lib core that starts a long-running subprocess once and returns its last sample one thing or two?

**Question.** A core of a lib module starts a long-running subprocess on its first call, with listeners that
outlive the call, keeps the last sample and returns it. When the issue was written, the card of a unit counted
"a listener, even declared inside another" as a second thing in a file, while the card Lib called a long-lived
listener a core's subscription and its state "a detail of the module, in its core"; the reviewer left the file
as a judgement call. Is starting the subprocess and reading it one purpose of one file?

**Context.** #172. No owner's answer: decided by the current rules, which changed after the issue was written.
Q99 (#164) removed the exception by kind — a part with one user, not exported, "a timer, a listener" among
them, may lie in its user's file; Q100 (#170) gave the state of a lib module its row and made law 5 a
permission. The same question as point 2 of #161, a settle timer inside a watcher, which this answer covers and
does not write.

**Status.** answered

**Answer.** One thing. The rules answered most of it already. The function that starts the subprocess and its
listeners have one user, the read, and are not exported: parts that lie in its file while the file stays small
and readable, by the row "A part with one user" of the card of a unit and law 5 — a timer inside a listener
is such a part too. The last sample is state that outlives a call: a detail of the module, in its core. Two
places still made a reader hesitate, and both are settled in the row "State that outlives a call" of the card
Lib. A holder with one user file "lies beside that file", which read as a file of its own: it lies in or beside
that file, as any one-user part does. And a start that is exported beside the read — called on start by a task,
or by an adapter — is a second exported function: law 5 lets "functions of one purpose — the get and the set
of one value" share a file, and did not say that a start and a read are such a pair. They are: both exist for
one running thing, neither is used without the other, and the state they share is seen by nobody else. So the
row says that a subprocess's start and read are one purpose, by law 5 — they may share a file named by their
common noun, and files split by role, with the holder beside them, stay as valid; the reviewer asks for neither.
What law 5 limits still holds: the file stays small and readable and under `maxFileLines`, and past that the
parts move out beside it. A subscription to the platform is the same case under the same row. The model and
the card of a unit are unchanged. No budget is raised: the card Lib stays at 1,095 words. Removed to make
room, each stated elsewhere: in its row "Reaching outside", "elsewhere, a violation" (the same row: "only in a
core"; the model: the core is the only code that reaches outside); in its Good example, "kept up to date", now
"the current size"; in its Bad example, "a task calls lib" (the model, law 4). No eval case holds a lib core
with an exported start and read or a one-user holder, so none expects otherwise; none was edited or run.

## Q108. Is a computation that only the app uses a lib module?

**Question.** Since Q91 a lib module might reach outside, wrap a package or only compute, so a one-line function
with one user became a folder with an `index`: four such functions cost eight files in four folders. The app
has a place for utils again (#182). Where does a computation lie now, and what is left of a lib module that
reaches nothing outside?

**Context.** #183, which depends on #182. The four statements of the issue are the owner's; the rest is decided
by the current rules.

**Status.** answered

**Answer.** A lib module reaches outside the process or wraps a package. A module that does neither — it only
computes — is allowed when lib modules or the ui-kit use it, since neither may import the app's utils folder.
A computation that one lib module uses lies inside that module, and one that only the app uses is a util,
placed by its users as any util is: the unit's utils folder, or the app's. Written into the Lib paragraph of
the model, into **Place.** of the card Lib and into its new row "A module that only computes". Decided while
writing:

- A module of computations whose only user is the app is a **violation**, as any code in a wrong place is. A
  module that one lib module uses and that is not inside it is stated, not graded: the reviewer says where it
  lies.
- The rule is about computations — utils. Stateful logic, a delay with its timer and error classes are not
  utils, and the row "The parts beside `index`" still lets a module that reaches nothing outside hold files
  of one kind, any kind; its three examples of kinds are removed, for room.
- The row "A core with no name, type or value of its module's subject" asked for a lib module of its own, which
  the new row forbids for a computation with one lib module as its user. The row now starts "A core, no
  computation": a general ability that reaches outside or keeps state is still a warning, a comparison of two
  objects stays where it is.
- The import table is unchanged: "lib modules that reach nothing outside" are the ones that wrap a package and
  the ones that compute for lib and the ui-kit. The card The ui-kit copies its row and is unchanged.
- The model no longer says that callers "do not learn whether it reaches outside, wraps a package or only
  computes": law 2 states the one entry, and the place of a computation now does depend on what it is.

Budgets: the model gives 13 words to the group `places` (1,367 to 1,354; 2,774 to 2,787), for the card Lib
(1,095 to 1,108); no total is raised. Removed from the card Lib to make room, each stated elsewhere: in
**Imports.**, "no store, no task, no level" (the row itself); the Good line of a Presenter that takes the
window size (the model, law 4); the Bad line of a function that reads the platform's storage outside lib (the
card Plain function). The fixtures: [evals.md](evals.md), "The fixtures after lib was narrowed"; none was run.

## Q109. Is a computation that has a name, left in the body of its user, a violation, and does the reviewer say so?

**Question.** A Presenter, stateful logic or a task often holds a computation that could be given a name — a
filter with a sort, a chain of derived values, page arithmetic, a label chosen by several conditions. The owner
finds it better as a named function, even three lines with one user: the name says what the lines are for, and
the function can be tested alone. The rules had only the advice of Q106, for one case — a returned value that
a transformation builds — and the reviewer did not report it. Is the wider case a rule, and where does the
function lie?

**Context.** #184, which depends on #182 (the util and the utils folder) and widens point 1 of Q106: one text,
not two. The statements of the issue are the owner's; the form is decided here.

**Status.** answered

**Answer.** It is advice, never a violation, and the reviewer gives it. One row of the card Plain function, "A
computation with a name in a Presenter, stateful logic or a task … or one repeated in two or more files": one
util, placed by its users. Decided while writing:

- **Where the function lies** is not said twice. "Placed by its users" is law 3 and the card A unit: with one
  user, the unit's utils folder; with users in two or more units, the app's. The row adds only what is stricter
  than the row "A part with one user" of the card A unit: the function stays above its user only in a very
  short file.
- **What gets no advice:** a lone simple ternary or a template string. The row lists what is a computation with a
  name, so that the answer can be checked in code.
- **The advice of Q106 is removed** from the row "A value that may be absent" of the card Presenter: a value a
  transformation builds is a computation with a name, and the new row covers it. That advice was not reported;
  the owner now asks the reviewer to advise, so this point of Q106 is replaced.
- **A second form of advice.** `advice, not checked: …` (Q102) is advice the reviewer does not report, and
  stays for every other case. Advice the reviewer reports is written `reported **advice**: …`, in bold as a
  warning is. The reviewer agent lists it under **Advice**, a new part of the report before Warnings; it is
  not a finding, not counted, and leaves the line `No findings` as it is. [rule-format.md](rule-format.md)
  names both forms.
- **The stack.** The Good example of the React file of Presenter held an inline filter with a mapping; it now
  calls a util, so the example does not show what the core advises against.

Budgets: both totals were used up. The reviewer agent takes 28 words from the group `additions` (1,500 to
1,528; 3,248 to 3,220), from five additions that were under their budgets. The group `kinds` is unchanged:
the card Plain function 386 → 449, from the cards Task 466 → 431, Presenter 425 → 411, Stateful logic 346 → 336
and Store 369 → 365. Removed to make room, each stated elsewhere: the row "A step or a request only this task
calls" of the card Task (a step above its task: the row "A part with one user" of the card A unit; a request
with one caller above that task, over `request`: the row "The module of the app's own server" of the card
Lib); the row "Calling a task" of the card Stateful logic, which held only a link; "UI state" and "I/O" in the
examples of the card Plain function, "not a task" in the Bad example of the card Stateful logic and "that
page's own logic" in the Bad example of the card Store (their own rows). No eval case expects a report without
advice, and advice changes no expected finding or warning: a clean case is graded by its line `No findings`,
which stays. None was edited, and none was run.

## Q110. Is a lib core that names the fields of the app's data a violation when it imports nothing of the app?

**Question.** A core of a tracker's module keeps the context of the events for the app. It types the context
as a page path and a set of flags and compares the sent context with the next one field by field. It imports
nothing of the app, so the reviewer passed it twice, though the card Lib says a core holds "nothing of the
app's needs". Is it a violation, and how does the reviewer tell such a field from one the core may name?

**Context.** #180. The owner caught the case in review; the fix was a context of any values and a generic
comparison of two objects, with the fields named only by the app. #179, later in the same release, settles the
names a core defines itself.

**Status.** answered

**Answer.** A violation. The rules said so in two general places — "nothing of the app's needs" in the row of
`core/`, and "shaped by a domain entity" in the row of code that knows the app by meaning — but a context is
no domain entity, and the reviewer checked a core by its imports. The card Lib has a row of its own: "A core
whose types or logic name a field of the app's data, not of its module's subject": a violation, with no import
too; the core takes any object and treats its fields alike, and an adapter or the app names them. Decided
while writing:

- **A row of its own, not a longer row "Code outside `adapters/` that knows the app by meaning".** That row
  answers "app code, placed by its users": the file leaves lib. Here the core stays and loses the names, so the
  answer differs.
- **Which fields a core may name:** those of its module's subject — the options of a request, the latitude of
  a position, the token of a session. The words are those of the row "A core … with no name, type or value of
  its module's subject", so the two rows draw one line: a path and flags are not the subject of a tracker, they
  are what the app tracks. A name the core defines and sends as its own is left to #179.
- **Who names the fields:** the app, or an adapter — an adapter is fitted to a need of the app and may import
  its types, so a conversion to the app's shape there is not this case.
- **No line in the Bad example:** the row carries its example, and an example case is shown once.
- **The reviewer agent** has one line in its section 4: a lib core is checked by what its types and logic
  name, not only by its imports. The rule stays in the card; the line only says where to look.

Budgets: none is raised. The card Lib stays at 1,108 words. Removed to make room: "neither imports utils" (the
import table of the model; the link moved to "a util"); "a subscription to the platform too" in the row of
`core/` (the row "Reaching outside" and the Good example); "(loading, the error, a subscription)" in the row
of adapters and "a refresh" in the server's row, examples that the row or its last sentence repeats; "a
conversion only one loader calls among them" and "flat beside it or an entry folder" in the row of a file with
parts (the card A unit, linked there, and the Good example); in the advice on a core of its own module, "does
not import it" and "takes new values", which the Good example shows; and words in eight lines of the examples.
The reviewer agent stays at 1,528: "to find the plugin's files", "a signal, not a violation" and "do not leave
it out" are removed. The cores of the eval fixtures name only fields of their own subject — the options of a
request, a position, a share target, a session's token — so no case expects otherwise; none was edited or run.

## Q111. Is a name a lib core defines for itself a dependency by key when a registry of the app lists it too, and is a generic core with its type parameters fixed an adapter?

**Question.** A core of a module that watches the user's activity sends events of its own by name — a click,
a return to the tab after a time away — and holds the time that makes a return. The app has a registry of
events that checks every event before it is sent, so the names stand there too. The reviewer flagged the core
twice, as a judgement: "a dependency by key", and, for the time away, "the app's own choice" that a core may
not hold as a constant. In the same module an adapter is only a generic function of the core with its type
parameter set to a type of the app. Is the core wrong, and is that an adapter?

**Context.** #179. Both findings were left unfixed in the project they came from. Q110 (#180) left this case
open: "a name the core defines and sends as its own".

**Status.** answered

**Answer.** The core is right, and so is the adapter. The row "A dependency by key" of the card Lib says what
is not one: "a name the core defines and sends as its own — the event `returned`, which the app's registry
lists too — or a value that defines it, the time away: the module's subject". The row of `adapters/` lists
"a generic core with its type parameters fixed". Decided while writing:

- **Why the name is the core's.** A dependency by key is a lookup by a name defined outside lib: the name
  belongs to the app and lib needs the app to resolve it. Here the module defines the name — no unit of the
  app owns the tab's visibility, and the module is the one that knows the user came back. The registry only
  lists the name so that other code can check and read the event; the dependency goes from the app to lib.
- **One line with Q110.** The row of Q110 forbids a core to name "a field of the app's data, not of its
  module's subject"; this sentence calls the name the core defines "the module's subject", in the same words.
  A name of the app's data the core reads or decides by stays a violation; a name the core sends as its own is
  allowed. The test between them: who defines the name.
- **The value that defines the event** — the time away that makes a return — is the module's too, by the same
  reason: it is part of what the event means, and the module defines the event. This is not the last sentence
  of the row "What a core does not know", which stays: a decision of the app — the paths a tracker skips — is
  a parameter, never a constant of lib. The issue's Done-when names only the name; its comment brings the
  value as a part of the same finding, left unfixed for the same reason, so the sentence covers both.
- **The other way stays valid:** the app may hand the name in through the module's configuration, as the row
  "What a core does not know" says. The card does not repeat it; a setting that only one value can ever fill
  is not asked for.
- **The core still imports nothing.** A core that imports the registry, or its type, from the app breaks the
  import table as before; the sentence is about the name only.
- **A sentence of the row "A dependency by key", not a row of its own:** it says what the case of that row
  does not cover, and costs no second heading.
- **The adapter** is in the list of the row of `adapters/`, before the conversion: it is fitted to a need of
  the app — its type — and may import the app's types. The row's "never a wrapper … no one asked for" stays:
  the app asked for its type.

Budgets: none is raised. The card Lib stays at 1,108 words. Removed to make room, each stated elsewhere or an
example: "it could move to another project as it is" in the row of `core/` (a reason; the row states the
rule); "never because a value changed" in the row of stateful logic that runs an action (the row "An effect or
stateful logic that calls a task when a value changes" of the card Task, which the row links to and which
answers by the value's source); "the token, a retry" in the server's row and "a read of the token, a refresh"
in the row of the app's data (the last sentence of the server's row); `TokenListener` (the card View);
"however heavy"; and words in seven lines of the examples. No eval fixture holds such a core or such an
adapter, and no grader expects a finding on one; none was edited or run.

## Q112. Is a call of lib from a Presenter or stateful logic a violation when a task would only pass the call on?

**Question.** Presenters send an activity event through a typed lib adapter — next to the message in their
handler's `catch`, first in the handler of a ui-kit control, right after a form shows its error. Law 4 said
"an action of the app is a task, and the task calls lib", and that a Presenter takes directly only "a value
from outside with no business meaning". Read strictly, each such call needs a task of its own, and that task
would hold one line. The reviewer flagged the calls twice as a judgement, under law 4 and the row "Who calls
it" of the card Lib. Are they violations?

**Context.** #181. Both findings were left unfixed in the project they came from: the owner judged the direct
call simpler than a layer with nothing of its own.

**Status.** answered

**Answer.** No. Law 4 of the model adds, after the sentence on lib: "Either may call lib itself where a task
would only pass the call on — no step, condition or store change of its own. Advice, not checked: the task."
Decided while writing:

- **The test is what the task would hold, not what is called.** The cases are not listed — no "an event", no
  "a request": the code decides. A task whose body would be the one call of lib, with its arguments passed
  through and its result returned as it is, has nothing of its own. A step before or after the call, a
  condition on the app's data (the row "A caller that reads the app's data to decide whether to call" of the
  card Task) or a store change — a result written for units that did not call included — is the action's, and
  stays a task.
- **The task stays the recommended way,** in the form the rule format has for advice the reviewer does not
  report: "advice, not checked". The reviewer agent already says that what a text calls allowed, advice or
  "not checked" is no finding, so it gets no line.
- **In the model only.** The statement stands in one place. The cards Presenter and Stateful logic copy the
  row of imports and say nothing of lib; a row there would repeat law 4. The card Presenter is not changed.
- **The card Lib.** The row "Who calls it" links to law 4 and said that an act on the platform that returns
  nothing is called "by a task when one-off" (Q97). That read as a rule of its own, stricter than law 4; it is
  now "as an action when one-off", so law 4 answers it: a task, or the handler itself where the task would
  only pass the call on. The Bad line "calls postFavourite — an action of the app" is "calls postFavourite,
  changes the store — a task": the Good example has that task, and the store change is what makes it one.
  The row of the app's own server still says its requests are "called by tasks": it says where a request
  lies, and who may call it is the row "Who calls it".
- **A function that only passes the call on** — `sendFeedback = (text) => postFeedback(text)` among the
  parts of stateful logic — is still a task by its kind and is placed as one. The rule lets the caller make
  the call itself; it does not make a wrapper another kind.
- **A request of the app's server is not set apart.** A handler that calls one request and keeps the answer
  in its own state is the same case: the task would only pass the call on. This is wider than the events the
  issue came from, and follows from its test; a line between "an event" and "a request" would be a list of
  cases.
- **An app with no UI** has no Presenter; the row of a handler there (the addition of an app with no UI) is
  not changed.

Budgets: none is raised. The model stays at 1,354 words and the card Lib at 1,108. Removed from the model to
make room, each stated elsewhere: "A place says where code lies." (the heading Places and the map); "Each
import is checked by the places of both files and by their kinds." (the two tables, each of which says "imports
only what its row names", and "Inside a place, the table of kinds decides"); in the map, "the unit's own code"
(the definition of a unit) and "the same shape" (law 1); the first "only" of "Imports only go down the
picture". The eval graders are edited by hand, and no case was run: `orientation-lock-and-hourly-forecast`,
whose Presenter calls a one-off act of a lib core, is a clean case; `server-calls` and
`quote-search-and-countdown`, whose Presenters call one request and set their own state, expect three
findings in place of four and no finding on that Presenter. `filter-feedback-and-export` stays: its
`sendFeedback` is a task outside the tasks folder.
