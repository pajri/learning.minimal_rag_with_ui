# Backend Architecture

## Current implementation

The backend is a FastAPI application under `backend/` with four main packages:

- `api/`: routes, schemas, and dependency wiring.
- `application/`: ingestion and RAG orchestration services.
- `domain/`: pipeline steps, context, services, and ports.
- `infrastructure/`: ChromaDB, embedding, LLM, reranking, and filtering adapters.

The current API wiring uses ChromaDB, Hugging Face embeddings, Ollama generation, cross-encoder reranking, and filtering adapters. Resources are constructed at module import time.

## MVP direction

Keep the current backend and its single-corpus flow. The Next.js frontend calls `/ask` directly. Avoid adding PostgreSQL, user/session infrastructure, or authorization layers for the portfolio MVP.

Ingestion currently deletes both Chroma collections before loading. Keep this limitation visible; it is not a multi-user or incremental-ingestion design. If the MVP needs reliable content updates, define that concrete need before changing ingestion behavior.
