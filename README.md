# RAG Project Monorepo

A Retrieval-Augmented Generation service with a separate backend application and shared project documentation. The backend is FastAPI with ChromaDB, reranking, LLM answer generation, and input/output filtering. The monorepo layout is in place; the Next.js frontend has not been created.

## Repository structure

- `backend/`: existing FastAPI/RAG application, retaining its Hexagonal Architecture (`api/`, `application/`, `domain/`, and Python adapter package `infrastructure/`). Supporting assets and backend-specific setup live here too.
- `documentation/`: shared architecture, decisions, API contract, diagrams, and progress.
- `frontend/`: planned independent Next.js application; not created yet.
- root `infrastructure/`: reserved for future deployment configuration; not created yet.

See [Monorepo Migration Plan](documentation/architecture/MONOREPO_MIGRATION_PLAN.md) for the migration record and [AGENTS.md](AGENTS.md) for repository guidance.

## Backend setup

From the repository root:

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r backend/requirements.txt
Copy-Item backend/.env.example backend/.env
```

Configure provider credentials in `backend/.env`, then run the backend from its application directory:

```powershell
Set-Location backend
uvicorn api.main:app --reload
```

The equivalent launcher is `backend/run.bat`. Open `http://localhost:8000/docs` for Swagger UI. The process working directory is intentionally `backend/` so Python imports, `.env`, datasets, and relative Chroma persistence resolve consistently.

Run `POST /ingest_file` before `POST /ask` to load sample data. Ingestion currently clears both Chroma collections; preserve this behavior during structure changes and redesign it separately. Current routes and limitations are in [API_CONTRACT.md](documentation/api/API_CONTRACT.md), and implementation status is in [PROGRESS.md](documentation/progress/PROGRESS.md).

## Current limitations

- There is no Next.js application, PostgreSQL integration, authentication, or permission-aware retrieval yet.
- ChromaDB data is runtime state and must not be committed. `.env` files are local configuration and must not be committed; example templates remain tracked.
- The research notebook references legacy `app.*` modules absent from the backend source and should be treated as legacy until those imports are resolved.

Start with [ARCHITECTURE.md](documentation/architecture/ARCHITECTURE.md) for current architecture and agreed target decisions.
