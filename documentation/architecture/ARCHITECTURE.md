# Architecture Overview

## Current system

The repository currently contains a FastAPI RAG backend under `backend/`. There is no frontend. FastAPI routes are in `api/`, application orchestration is in `application/`, pipeline logic and ports are in `domain/`, and vendor/storage adapters are in `infrastructure/`.

The current flow is:

```text
POST /ingest or /ingest_file → chunk and store data in ChromaDB
POST /ask → filter input → expand query → retrieve chunks → filter/deduplicate → rerank
         → build prompt → call Ollama → filter output → return answer and sources
```

## MVP target

Add a separate Next.js portfolio frontend. It presents CV/project content and sends visitor questions directly to FastAPI `/ask`. FastAPI remains the RAG API and ChromaDB remains the current vector store.

Keep the MVP on the existing single-corpus model. No account system, PostgreSQL, KB sharing, or per-user authorization is required.

## Design constraints

- Keep frontend and backend separate.
- Keep HTTP handling in `api/`, use-case orchestration in `application/`, pipeline/ports in `domain/`, and external adapters in `infrastructure/`.
- Show source chunks returned by the backend so answers can be inspected.
- Do not present deferred multi-user designs as current MVP requirements or implementation.

See [BACKEND_ARCHITECTURE.md](BACKEND_ARCHITECTURE.md), [FRONTEND_ARCHITECTURE.md](FRONTEND_ARCHITECTURE.md), and [API_CONTRACT.md](../api/API_CONTRACT.md).
