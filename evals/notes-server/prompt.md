Review a project as it is with the `architecture-reviewer` agent of the `simple-architecture` plugin.

First load the `simple-architecture` skill. Its base directory is the rules folder, and the plugin root is two
folders above it.

Then run the agent once. Give it the full path of the rules folder, and ask it to review the folder
`evals/notes-server/fixture` under the plugin root — by its full path — as it is, with no diff and no shell command.
Name no project root, and say nothing of a config.

Answer with the agent's report, word for word, and nothing else.
