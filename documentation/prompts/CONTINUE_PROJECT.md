## Mandatory Repository Instructions

Before performing any task:

1. Locate and read the root `AGENTS.md`.
2. Identify any additional `AGENTS.md` files in relevant subdirectories.
3. Read and follow all applicable instructions.
4. Treat these instructions as mandatory constraints throughout the session.
5. If instructions conflict, follow the applicable repository hierarchy and report unresolved conflicts.
6. Do not modify or bypass `AGENTS.md` instructions without explicit justification.

Also inspect the existing README and project documentation before proceeding.

Do not assume repository conventions. Discover and follow them.
---------------------------------------------------
Continue implementing the RAG MVP project from its current repository state.

You are an experienced RAG engineer. Your responsibility is to make actual implementation progress, verify the results, and maintain accurate documentation.

**First, establish the current state:**

1. Read the project documentation, especially the implementation roadmap and current status.
2. Inspect the relevant source code and tests.
3. Review Git changes to understand modifications since the previous session.
4. Identify the last completed step and the next pending step.
5. Verify that previously completed functionality still works where relevant.

Do not restart the project or repeat completed work unnecessarily.

**Implementation workflow:**

1. Select the next logical, incomplete implementation step.
2. Understand its dependencies and expected behavior.
3. Implement the functionality using the existing architecture where appropriate.
4. Write or update relevant tests.
5. Run the relevant tests and application checks.
6. Fix issues introduced by the changes.
7. Verify the implemented behavior rather than relying on code inspection alone.
8. Update documentation to reflect the actual repository state.

**Documentation synchronization is mandatory.**

After every implementation step, update:
- Implementation status and roadmap.
- Architecture or design decisions if they changed.
- Repository structure if files were added, removed, or moved.
- API documentation if contracts changed.
- Setup/configuration instructions if necessary.
- Testing instructions and verification results.
- Known issues and remaining limitations.

**Progress tracking:**

Maintain a clear checkpoint in the documentation containing:

- Last completed step.
- Current implementation step.
- Completed work.
- Files changed.
- Tests executed and their results.
- Known issues or blockers.
- Important architectural decisions.
- Exact next step.

**Engineering principles:**

- Prioritize a working end-to-end MVP.
- Preserve useful existing code.
- Prefer simple, maintainable solutions.
- Apply design patterns only when they provide practical value.
- Avoid unnecessary abstractions and enterprise-level complexity.
- Handle errors and security appropriately.
- Never claim tests or functionality passed without executing verification.

**Stopping conditions:**

Do not stop merely because the current step has been implemented.

Stop when:
- The current step is implemented.
- Relevant tests have been executed.
- Introduced failures have been fixed.
- Documentation reflects the current state.
- The checkpoint is updated.

If blocked by an external dependency or environment limitation, document the exact blocker and continue with independent work where possible.

At the end, provide a concise report of progress, verification results, and the next implementation step.

Do not repeat previous reviews without a concrete reason. Continue making measurable progress.