# Repository Guide for Codex

## Repository boundaries

- The monorepo migration is complete. The existing FastAPI/RAG application is under `backend/`; shared docs remain under root `documentation/`.
- `frontend/` is a planned independent Next.js application and does not exist yet. Do not create it unless requested.
- Root `infrastructure/` is reserved for future deployment configuration. The Python adapter package is `backend/infrastructure/`.
- Preserve the backend's Hexagonal Architecture: HTTP adapters in `backend/api/`, use cases/DTOs in `backend/application/`, business/pipeline logic and ports in `backend/domain/`, and vendor/storage adapters in `backend/infrastructure/`.

## Change discipline

- Inspect actual files and current documentation before editing; distinguish implemented behavior from agreed decisions and proposals.
- Do not implement authentication or alter business logic without a direct request.
- Do not delete source, datasets, notebooks, diagrams, local vector data, or user files.
- Do not move or rename project files unless directly requested and approved. Keep frontend and backend independent.
- Do not claim validation that was not performed. Run backend commands from `backend/` unless intentionally testing another supported invocation.

## Secrets and generated data

- Never commit `.env`, `.env.*` local files (including frontend `.env.local`), credentials, or tokens. Keep example templates such as `.env.example` tracked intentionally.
- Never commit ChromaDB runtime/persisted data (`chroma_db/` at root or nested under an application). Confirm ignore rules and Git status before staging changes.
- Avoid printing secret values while inspecting configuration.

## Runtime conventions

- Backend startup: from `backend/`, run `uvicorn api.main:app --reload` or `./run.bat` on Windows.
- Backend settings derive their base directory from `backend/infrastructure/config.py`; keep the backend `.env` and `dataset/` at the expected paths. Chroma's default persistence path is relative to the backend working directory.
- The research notebook references legacy `app.*` modules absent from the current repository; do not present it as runnable unless those imports are resolved or the notebook is explicitly treated as legacy.

## Documentation

- Shared architecture, ADRs, API contract, diagrams, migration record, and progress remain under root `documentation/`.
- Update progress only with verified current status. Mark target functionality as proposed until implemented.
## Persistent context and session continuity

The repository is the persistent source of truth. Do not rely on chat history or model memory as the only record of project knowledge.

Before starting a task:
1. Read `documentation/PROJECT_CONTEXT.md`.
2. Read `documentation/progress/CURRENT_STATE.md` and `documentation/progress/NEXT_STEPS.md`.
3. Read relevant architecture documents, ADRs, and API contracts.
4. Inspect the actual source code and Git working tree before assuming documentation is current.

Use this evidence order when information conflicts:
1. Current source code and executable tests for implemented behavior.
2. Accepted ADRs and explicit project-owner decisions for intended behavior.
3. Current-state and handoff documents for task progress.
4. Other architecture documents and proposals.
5. Conversation history only when the information has not been captured elsewhere.

Never silently resolve a conflict. Report it and ask for a decision when it affects behavior or architecture.

### Context-window and handoff protocol

Do not wait until the context window is exhausted. At the end of every meaningful task:
1. Update `documentation/progress/CURRENT_STATE.md` with verified changes, files changed, validation performed, and remaining issues.
2. Update `documentation/progress/NEXT_STEPS.md` if priorities or dependencies changed.
3. Update `documentation/progress/HANDOFF.md` with the exact task to resume, relevant files, decisions, blockers, and first next action.
4. Update architecture documents or ADRs only when durable design decisions change.
5. Keep handoff notes concise; do not paste the entire conversation into project documentation.

When continuing in a new conversation:
1. Read `HANDOFF.md`, `CURRENT_STATE.md`, and `NEXT_STEPS.md`.
2. Inspect the named files and Git working tree.
3. Verify that the described checkpoint still matches the repository.
4. Continue from the first uncompleted step; do not repeat completed work unnecessarily.

Separate completed and verified, changed but unverified, pending, blocked, proposed, and open decisions.

### Task completion report

Report what changed, files changed, important decisions, exact commands/tests and outcomes, what was not tested, risks/blockers, and the next step. Do not claim completion merely because code was written.
