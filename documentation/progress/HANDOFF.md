# Session Handoff

**Prepared:** 2026-12-24  
**Purpose:** Resume the current project work in a fresh ChatGPT, Codex, or Claude Code session.

## Resume instruction

Resume the active phase and status recorded in [`ROADMAP.md`](../ROADMAP.md). The current checkpoint is recorded in [`CURRENT_STATE.md`](CURRENT_STATE.md), and the ordered work is in [`NEXT_STEPS.md`](NEXT_STEPS.md).

**Immediate task:** Start Phase 2 Workstream A, item 1 in `NEXT_STEPS.md`: discuss who owns a Knowledge Base and whether ownership can be transferred.

## Read before continuing

1. Repository-root `AGENTS.md` — permanent rules and required reading order.
2. `PROJECT_CONTEXT.md` — product and repository context.
3. `ROADMAP.md` — authoritative phase and exit criteria.
4. `progress/CURRENT_STATE.md` — verified implementation facts and limitations.
5. `progress/NEXT_STEPS.md` — detailed task list and first task.
6. `decisions/ADR-001-kb-and-sharing.md` — current KB/sharing direction and unresolved questions.
7. `architecture/DOMAIN_MODEL.md` and `architecture/BACKEND_ARCHITECTURE.md` — relevant design context.

## Instructions for the immediate task

- Do not implement application features or modify application source code during this design discussion.
- Do not invent KB ownership or sharing policy. Present viable options, explain trade-offs, and ask the project owner to choose.
- Update ADR-001 only after the project owner makes a decision.
- After the task, update `CURRENT_STATE.md`, `NEXT_STEPS.md`, and this handoff with verified results and the next resume point.
- Do not start Phase 3 until Phase 2 exit criteria are verified and the project owner explicitly approves the transition.

This file is a session pointer, not a second copy of project status or the task backlog. If it conflicts with `ROADMAP.md`, `CURRENT_STATE.md`, or `NEXT_STEPS.md`, those source-of-truth documents take precedence; then refresh this handoff.
