# RAG API (FastAPI + ChromaDB + Ollama)

A small Retrieval-Augmented Generation API with document ingestion, vector retrieval, reranking, LLM answer generation, and input/output filtering.

## Architecture

- `api/`: FastAPI endpoints, schemas, and dependency wiring.
- `application/`: use-case services, DTOs, and RAG pipeline factory.
- `domain/`: pipeline steps, ports, models, and framework-independent services.
- `infrastructure/`: ChromaDB, Hugging Face embeddings, LLM, reranker, and filtering adapters.
- `dataset/`: sample knowledge-base JSON files.
- `notebooks/`: research and evaluation notebook source.
- `console/`: interactive console and database inspection utilities.
- `documentation/`: architecture diagrams.

## Requirements

- Python 3.10+
- Ollama with the configured model available locally
- pip
- OpenAI API key for the configured moderation filters

## Setup

```bash
python -m venv .venv
.venv\\Scripts\\activate
pip install -r requirements.txt
```

Copy `.env.example` to `.env` and configure the keys:

```dotenv
OPENAI_API_KEY=<your_openai_api_key>
DEEPSEEK_API_KEY=<your_deepseek_api_key>
```

The current API uses Ollama for answer generation and OpenAI for moderation. `DeepSeekProvider` is retained as an adapter but is not wired into the current API configuration.

## Run

```bash
uvicorn api.main:app --reload
```

Or run `run.bat` on Windows. Open `http://localhost:8000/docs` to use Swagger UI.

Call `POST /ingest_file` to load the sample knowledge base, then `POST /ask` to query it. Example request bodies are in `sample_request/`.

## Important limitations

- The local `chroma_db/` directory is generated at runtime and is not included in this archive. Run ingestion to populate it.
- Ingestion intentionally clears the document and question collections before loading the supplied data, matching the current test workflow.
- The question-mapping collection is populated during ingestion, but the current retrieval pipeline searches document chunks only.
- Authentication and per-user document authorization are not implemented. Do not expose this API publicly before adding them.
- Infrastructure objects are still initialized during import in `api.dependencies`; moving initialization into FastAPI lifespan is a separate improvement.

See `CLEANUP_NOTES.md` for the cleanup scope and retained experimental components.
