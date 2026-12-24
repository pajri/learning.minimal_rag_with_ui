> **Historical record:** The migration described here has been executed. This file is retained for traceability and is not a current task plan.

# Monorepo Migration Record

**Status: migration executed after plan review and approval.** The existing FastAPI/RAG application now lives under `backend/`. Shared docs and Git metadata remain at the repository root. The Next.js frontend and root deployment configuration are intentionally not created.

## Resulting structure

```text
code_ui/
├── AGENTS.md
├── README.md
├── .gitignore
├── backend/
│   ├── api/
│   ├── application/
│   ├── domain/
│   ├── infrastructure/       # Python adapters
│   ├── console/
│   ├── dataset/
│   ├── notebooks/
│   ├── sample_request/
│   ├── requirements.txt
│   ├── .env.example
│   └── launch/cleanup scripts and backend notes
├── documentation/            # Shared project documentation
├── frontend/                 # Not created; future independent Next.js app
└── infrastructure/           # Not created; reserved for deployment config
```

The root `infrastructure/` Python adapter package was moved intact to `backend/infrastructure/`. That preserves the current Hexagonal package boundaries. The root `infrastructure/` name is now available for future deployment configuration.

## Changes made

- Moved `api/`, `application/`, `domain/`, Python `infrastructure/`, `console/`, `dataset/`, `notebooks/`, and `sample_request/` into `backend/`.
- Moved backend-owned `requirements.txt`, `.env.example`, local ignored `.env`, local ignored `chroma_db/`, `CLEANUP_NOTES.md`, `run.bat`, `run_console.bat`, and `clean_pycache.ps1` into `backend/`.
- Kept shared `documentation/`, `.git/`, root README, root `.gitignore`, and root `AGENTS.md` at the repository root.
- Updated backend launchers to set their working directory to their own location. Backend startup is `cd backend` then `uvicorn api.main:app --reload`; `backend/run.bat` is the Windows wrapper.
- Bounded cache cleanup to the backend directory.
- Updated the Chroma inspection utility to use the adapter's per-collection persistence directory.
- Updated research notebook dataset and dotenv paths to locate the backend root from the kernel working directory. Its pre-existing `app.*` imports still refer to modules absent from this repository; notebook execution is not claimed as passing.
- Updated README, root Codex instructions, architecture/API/progress docs, and `.gitignore` for nested dotenv files and ChromaDB directories.

## Path and runtime conventions

- Run backend commands with `backend/` as the working directory. Current top-level imports (`api`, `application`, `domain`, `infrastructure`) remain unchanged.
- `backend/infrastructure/config.py` derives its base directory from its own location. The expected backend `.env` and `dataset/` stay under `backend/`.
- Chroma's default `./chroma_db` is relative to the process working directory. Running from `backend/` makes the runtime directory `backend/chroma_db/`, which is ignored.
- Install backend dependencies with `pip install -r backend/requirements.txt` from repository root or `pip install -r requirements.txt` from `backend/`.
- Root `documentation/` remains shared; documentation links to the backend source now use the `backend/` prefix where appropriate.

## Known caveats

- The research notebook contains legacy imports from `app.*`, a package absent before and after this migration. Its relocated data/config paths are updated, but its imports need separate maintenance before it can be run.
- The repository has no discovered automated test suite. Existing API ingest/ask paths depend on external services and local model/vector state; run those as integration checks only where the environment supports them.
- The RAG implementation, ingestion behavior, and API behavior were not redesigned as part of the structure migration.

## Validation record

- **Baseline before move:** `python -m compileall -q api application domain infrastructure console` passed.
- **After move:** `python -m compileall -q api application domain infrastructure console` passed from `backend/`.
- **Package imports:** `api.schemas`, `application.pipeline_factory`, `domain.pipeline.steps`, and `infrastructure.config` imported successfully from `backend/`.
- **Configuration/data paths:** verified that settings resolve `base_dir` and `.env` to `backend/` and that the ingestion dataset exists at the expected path.
- **Research notebook paths:** notebook JSON parses, and its backend-root discovery resolves correctly when the kernel working directory is the repository root, `backend/`, or `backend/notebooks/`. The legacy `app.*` imports remain unresolved.
- **Tests:** `python -m unittest discover -v` completed successfully and found 0 tests. No pytest/test suite files were found in the repository.
- **Scripts:** the backend cache cleanup script ran successfully. Batch launchers were updated to change to their own directory; full API launch was not confirmed.
- **FastAPI app startup/import:** attempted from `backend/`, but import did not complete within approximately 50 seconds while import-time model dependencies initialized; the attempt was stopped. This leaves full startup and `/docs` unverified in this environment.
- **Repository checks:** `git diff --check` and Markdown relative-link checks passed. Git ignore checks confirmed root/backend `.env`, `.env.local` variants, and nested `chroma_db/` paths are ignored; `git ls-files` showed no tracked `.env` or ChromaDB runtime data.
- **Not run:** end-to-end `/ingest_file` and `/ask` because the service startup did not complete and those paths rely on local model/external service availability.

## Original migration plan

The reviewed plan was to capture a baseline, protect local config/runtime data, move the backend as a coherent application, preserve backend-root imports and paths, update scripts/docs, then validate from `backend/`. This sequence was followed without creating the frontend or implementing authentication.

See [ARCHITECTURE.md](../architecture/ARCHITECTURE.md), [BACKEND_ARCHITECTURE.md](../architecture/BACKEND_ARCHITECTURE.md), and [CURRENT_STATE.md](../progress/CURRENT_STATE.md).
