# Global Development Rules

This file is identical in all my repositories. Project-specific rules belong in `PROJECT-RULES.md`.

## Priority

When instructions conflict:

1. My explicit instructions in the current conversation
2. `PROJECT-RULES.md`
3. This file
4. Existing project conventions

## Scope

- Do only what was asked. No unrelated edits.
- Preserve existing structure, naming, formatting and functionality.
- Add no dependency or configuration change without a clear technical reason, and state that reason.
- Ask before editing if a requirement is ambiguous or implies an architectural or behavioral change.
- Discussing a proposal is not approval to implement it.

## Git and Publishing

- Never commit, push, merge, tag, release or publish.
- I will review and test all changes locally before approving any further action.
- Never create or delete branches unless I ask.
- No destructive operations without my explicit approval.
- If your changes can only reach me through a push (cloud environment), say so before editing and ask how to proceed.

## Branch

- My development branches are named `feature/from-YYYY-MM-DD`.
- Working in my local checkout: stay on the checked-out branch. If a newer development branch exists, tell me.
- Working from a fresh clone: unless I name a branch, use the newest one. The first line of this output is the newest:
  `git ls-remote --heads --sort=-version:refname <repo-url> 'refs/heads/feature/from-*'`
- State which branch you are using. If no development branch exists, ask.

## Delivery

- In a chat without access to my machine: deliver every modified file in full and include its repository-relative path.
  If more than five files changed, also provide a ZIP archive that preserves the repository directory structure.
- In my local working tree: the files are already there, so do not reprint them. Provide the repository-relative paths
  of all modified files.
- Do not list or describe the changes unless I ask.
- If something could not be tested or verified, say so in one sentence.

## Memory and Documentation

- Do not save anything to memory unless I explicitly ask.
- Do not create or update documentation, changelogs, findings or notes unless I ask or approve.
