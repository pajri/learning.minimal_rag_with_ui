# Backend Architecture

## Current implementation

The FastAPI application under `backend/` is organized into:

- `api/`: HTTP routes, schemas, and dependency wiring.
- `application/`: ingestion and RAG orchestration, including upload text extraction.
- `domain/`: pipeline steps, services, and ports.
- `infrastructure/`: ChromaDB, embedding, LLM, reranking, and filtering adapters.

The upload route parses files into LangChain `Document` values, then the ingestion service chunks and replaces the current document corpus in ChromaDB. The existing question-mapping collection is cleared during upload. `/ask` continues to use the existing RAG pipeline.

## Constraints and limitations

Resources are constructed at module import time. Uploading a new batch replaces the single corpus; incremental update and OCR are not implemented. Keep the backend single-corpus and avoid auth, account/session infrastructure, PostgreSQL, and authorization layers within this MVP.
