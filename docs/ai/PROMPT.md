# Prompt

## General Instructions

> Settings → Your Claude → Instructions

When I ask you to work on one of my GitHub repositories:

1. Unless I name a branch, use the newest feature/from-YYYY-MM-DD branch. The first line of this command is the newest:
   git ls-remote --heads --sort=-version:refname <repo-url> 'refs/heads/feature/from-*'
   If there is none, ask me.
2. Clone that branch and tell me its name.
3. Before changing anything, read docs/ai/GLOBAL-RULES.md and docs/ai/PROJECT-RULES.md and follow them. If either is
   missing, tell me before continuing.
   Do not save anything from these tasks to memory.