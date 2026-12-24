# Architecture Overview

## System

The repository has a separate Next.js frontend and FastAPI backend. The UI provides Chat and Upload context views for a general, single-corpus document RAG MVP.

```text
PDF / DOCX / JSON / TXT upload
  → Next.js multipart request → FastAPI extraction → chunking → ChromaDB
  → Next.js question request → FastAPI filters → retrieval → reranking
  → Ollama generation → answer and source chunks
```

FastAPI routes live in `backend/api/`, use-case orchestration in `backend/application/`, pipeline logic and ports in `backend/domain/`, and vendor/storage adapters in `backend/infrastructure/`. The upload route parses the entire batch before clearing and replacing the existing document corpus.

## Constraints

- Keep frontend and backend independent; the browser calls FastAPI directly.
- Show source chunks returned by the backend.
- The MVP has one corpus. No accounts, PostgreSQL, sharing, or permission-aware retrieval.
- Architecture docs describe boundaries; source and verification determine implementation status.

See [BACKEND_ARCHITECTURE.md](BACKEND_ARCHITECTURE.md), [FRONTEND_ARCHITECTURE.md](FRONTEND_ARCHITECTURE.md), and [API_CONTRACT.md](../api/API_CONTRACT.md).
