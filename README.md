# CV Portfolio RAG MVP

A public CV and project portfolio with a RAG assistant that answers questions about the portfolio owner's experience. The repository currently contains the FastAPI RAG backend; the Next.js frontend is planned and has not been created.

## Repository

- `backend/`: current FastAPI application and RAG pipeline.
- `frontend/`: planned Next.js portfolio and chat UI.
- `documentation/`: project context, current API, architecture, and short MVP roadmap.

## Run the backend

Install dependencies and prepare local configuration:

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r backend/requirements.txt
Copy-Item backend/.env.example backend/.env
```

Set the required provider configuration in `backend/.env`, then start from the backend directory:

```powershell
Set-Location backend
uvicorn api.main:app --reload
```

Open `http://localhost:8000/docs`. Load the configured sample data with `POST /ingest_file`, then ask a question with `POST /ask`.

## MVP scope

The planned frontend will show the CV/projects and call FastAPI `/ask` directly. The MVP uses the existing single-corpus ingestion model. Accounts, PostgreSQL, KB sharing, and multi-user authorization are deferred.

See [PROJECT_CONTEXT.md](documentation/PROJECT_CONTEXT.md), [ROADMAP.md](documentation/ROADMAP.md), and [CURRENT_STATE.md](documentation/progress/CURRENT_STATE.md). Current route details are in [API_CONTRACT.md](documentation/api/API_CONTRACT.md).
