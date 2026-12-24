# Repository Guide for Coding Agents

These instructions apply to Codex, Claude Code, and other coding agents working in this repository.

## 1. Repository boundaries

- The monorepo migration is complete. The existing FastAPI/RAG application is under `backend/`; shared documentation is under root `documentation/`.
- The active product goal is a public CV/project portfolio MVP with a RAG assistant over the existing single corpus. The frontend is an independent Next.js application; the project owner has requested its implementation.
- Keep the MVP small: do not add accounts, authentication, PostgreSQL, KB sharing, or multi-user authorization unless the project owner explicitly changes the product scope. Earlier multi-user ADRs are deferred and are not active MVP requirements.
- Root `infrastructure/` is reserved for future deployment/operations configuration. The Python adapter package is `backend/infrastructure/`.
- Preserve the backend's Hexagonal Architecture: HTTP adapters in `backend/api/`, use cases and DTOs in `backend/application/`, business/pipeline logic and ports in `backend/domain/`, and vendor/storage adapters in `backend/infrastructure/`.

## 2. Change discipline

- Inspect actual files and current documentation before editing. Distinguish implemented behavior from accepted decisions and proposals.
- Do not implement authentication or alter business logic without a direct request and an approved task scope.
- Do not delete source code, datasets, notebooks, diagrams, local vector data, or user files unless explicitly requested and approved.
- Do not move or rename project files unless directly requested and approved. Keep frontend and backend independent.
- Do not claim validation that was not performed. Run backend commands from `backend/` unless intentionally testing another supported invocation.
- Do not stage, reset, discard, or overwrite existing Git changes without explicit approval.

## 3. Secrets and generated data

- Never commit `.env`, `.env.*` local files (including frontend `.env.local`), credentials, or tokens. Keep example templates such as `.env.example` tracked intentionally.
- Never commit ChromaDB runtime/persisted data (`chroma_db/` at root or nested under an application). Confirm ignore rules and Git status before staging changes.
- Avoid printing secret values while inspecting configuration. If a shared archive exposed real credentials, recommend rotating them without reproducing their values.

## 4. Runtime conventions

- Backend startup: from `backend/`, run `uvicorn api.main:app --reload` or `run.bat` on Windows.
- Frontend startup: from `frontend/`, run `npm run dev`.
- Backend settings derive their base directory from `backend/infrastructure/config.py`; keep the backend `.env` and `dataset/` at the expected paths. Chroma's default persistence path is relative to the process working directory.
- The research notebook references legacy `app.*` modules absent from the current repository. Do not present it as runnable unless those imports are resolved or the notebook is explicitly treated as legacy.

## 5. Required documentation reading order

At the start of a new session or task, read these files in order:

1. `AGENTS.md` (this file): permanent repository rules and working constraints.
2. `documentation/PROJECT_CONTEXT.md`: product purpose, repository layout, and stable architectural context.
3. `documentation/ROADMAP.md`: authoritative MVP scope and implementation sequence.
4. `documentation/progress/CURRENT_STATE.md`: verified implementation facts, completed work, and known limitations.
5. `documentation/progress/NEXT_STEPS.md`: immediate actionable tasks for the MVP.
6. `documentation/progress/HANDOFF.md` when resuming work from another session or LLM.

Then read only the task-relevant material:

7. Relevant ADRs under `documentation/decisions/` before changing behavior governed by those decisions.
8. Relevant architecture documents under `documentation/architecture/`.
9. `documentation/api/API_CONTRACT.md` when changing or implementing API behavior.
10. Relevant source code and tests. Source code and test results, not documentation, determine what is implemented.

Do not read every design document for every small task. Read all documents that govern the requested change.

## 6. Documentation responsibilities and authority

- `ROADMAP.md` is the single authority for MVP scope and implementation sequence.
- `CURRENT_STATE.md` is the single current checkpoint for verified implementation status, completed-work summary, and known limitations. It is not a second roadmap or task checklist.
- `NEXT_STEPS.md` is the immediate actionable task list. It does not replace the roadmap.
- `HANDOFF.md` is a short session-resumption note: where to resume, what to read, and the immediate task. It points to the other documents instead of copying them.
- `PROJECT_CONTEXT.md` is stable project context, not a progress log.
- `ARCHITECTURE_DECISIONS.md` is an index. The individual ADR is authoritative for its detailed decision, rationale, and consequences.
- Architecture documents describe intended structure and constraints; they do not prove implementation.
- `API_CONTRACT.md` must distinguish source-verified current endpoints from proposed target capabilities.
- `history/` contains historical records, not current execution instructions.

If documents conflict, identify the conflict. Inspect source code for implementation facts. Ask the project owner when a product or architecture decision is unclear; do not silently choose an answer.

## 7. Status vocabulary

Use these terms consistently:

- **Implemented**: present in source and verified by an appropriate check or test.
- **Accepted**: explicitly approved architectural/product direction; it may not be implemented.
- **Proposed**: candidate design awaiting approval.
- **Open**: decision or detail is not settled.
- **In Progress**: work started but acceptance criteria are not met.
- **Completed**: all stated acceptance criteria have been verified.
- **Blocked**: work cannot proceed; name the blocker.
- **Not Started**: work has not begun.
- **Historical**: retained for reference; not current execution guidance.

Never use Accepted as a synonym for Implemented. Never mark work complete based only on documentation being written.

## 8. Before a task

1. Identify the current MVP step in `ROADMAP.md` and `NEXT_STEPS.md`.
2. Confirm the task is listed in `NEXT_STEPS.md` or explicitly approved by the project owner.
3. Read the governing ADR, architecture, and API documents.
4. Inspect the relevant source and tests to establish the actual starting state.
5. State material assumptions, conflicts, and decisions that require owner input.

## 9. After a task

1. Run relevant checks/tests and report exact commands and outcomes. Do not claim checks that were not run.
2. Update the specific ADR/design/API document affected by the work.
3. Update `CURRENT_STATE.md` with verified outcomes and newly discovered limitations.
4. Update `NEXT_STEPS.md` with completed/pending tasks and the next concrete action.
5. Update `HANDOFF.md` when a session ends or another LLM needs to resume.
6. Update `ROADMAP.md` when MVP scope, sequence, or step status changes.
7. Do not create additional progress, handoff, or workflow files; use the existing files according to their responsibilities.

## 10. MVP scope control

Keep implementation within the CV/project portfolio MVP in `PROJECT_CONTEXT.md` and `ROADMAP.md`. Do not restore deferred multi-user scope or add enterprise infrastructure without an explicit project-owner request. When the owner changes MVP scope, update `PROJECT_CONTEXT.md`, `ROADMAP.md`, `CURRENT_STATE.md`, `NEXT_STEPS.md`, and `HANDOFF.md` together.

## 11. Scope and safety

- For documentation-only tasks, do not modify application source code.
- Do not implement product features unless explicitly requested and authorized.
- Do not change an accepted ADR without discussing the change with the project owner and recording its rationale.
- Keep unprovided CV, employment, education, and contact details as editable placeholders; do not invent personal facts.
- Do not describe target/proposed behavior as current implementation.
