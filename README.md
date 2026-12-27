# Single-Corpus Document RAG MVP

A general document RAG application: upload PDF, DOCX, JSON, or TXT files on any topic, index them in one ChromaDB corpus, and chat with answers grounded in retrieved source material.

## Repository

- `backend/`: FastAPI API and RAG pipeline.
- `frontend/`: Next.js workspace with Chat and Upload context views.
- `documentation/`: project context, architecture, API contract, roadmap, and progress checkpoint.

## Run the backend

From the repository root, create an environment and install requirements:

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r backend/requirements.txt
Copy-Item backend/.env.example backend/.env
```

Chat uses a local Ollama service. Start Ollama and make the model configured by `LANGUAGE_MODEL` available; the default is `qwen2:0.5b`. Set any provider configuration in `backend/.env`, then start the API:

```powershell
Set-Location backend
uvicorn api.main:app --reload
```

Open `http://localhost:8000/docs`. The frontend defaults to API URL `http://localhost:8000`; set `FRONTEND_ORIGIN` if the frontend origin differs from `http://localhost:3000`.

## Run the frontend

Use Node.js 20.9 or newer. From `frontend/`, install dependencies and start Next.js:

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`. Uploading a batch replaces the current corpus. Scanned PDFs without an embedded text layer and legacy `.doc` files are not supported.

## Scope

The MVP has one local corpus and no accounts, authentication, PostgreSQL, KB sharing, or multi-user permissions. See [PROJECT_CONTEXT.md](documentation/PROJECT_CONTEXT.md), [ROADMAP.md](documentation/ROADMAP.md), [CURRENT_STATE.md](documentation/progress/CURRENT_STATE.md), and [API_CONTRACT.md](documentation/api/API_CONTRACT.md).
