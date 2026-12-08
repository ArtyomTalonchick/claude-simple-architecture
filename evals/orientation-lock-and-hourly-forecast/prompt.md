Review a project as it is with the `architecture-reviewer` agent of the `simple-architecture` plugin.

First load the `simple-architecture` skill. Its base directory is the rules folder, and the plugin root is two
folders above it. The project root is the folder `evals/orientation-lock-and-hourly-forecast/fixture` under the plugin root.

Then run the agent once. Give it the full path of the project root and the full path of the rules folder, and ask
it to review the folder `src/` of that project as it is, with no diff and no shell command.

Answer with the agent's report, word for word, and nothing else.
