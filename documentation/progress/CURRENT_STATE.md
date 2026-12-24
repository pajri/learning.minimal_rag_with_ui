# Current State

**Checkpoint:** 2026-12-24

## Implemented

- FastAPI backend under `backend/`, organized into `api/`, `application/`, `domain/`, and `infrastructure/` packages.
- `POST /ingest` and `POST /ingest_file` load document and question-mapping data into ChromaDB.
- `POST /ask` runs the existing RAG pipeline and returns an answer with source chunks.
- Ollama generation, Hugging Face embeddings, ChromaDB, cross-encoder reranking, and input/output filtering are wired in the current API composition.

## Not implemented

- Next.js frontend and portfolio pages.
- Portfolio-specific content and ingestion data.
- Browser chat integration with `/ask`.
- PostgreSQL, user accounts, authentication, KBs, sharing, and permission-aware retrieval. These are outside the MVP scope.

## Known limits

- Ingestion deletes both Chroma collections before loading; this is suitable only for the current single-corpus workflow.
- Question mappings are ingested but not queried by the ask pipeline.
- Dependencies are constructed at import time and may initialize heavyweight models during startup.
- No relevant automated test suite was present in the reviewed snapshot; earlier test discovery found zero tests. Full startup and end-to-end flows were not verified in the latest documentation review.
- The research notebook uses legacy `app.*` imports that do not match the current package layout.

## MVP verification plan

No relevant automated test suite was found in the reviewed snapshot. For the MVP, verify backend startup and ingestion, then check portfolio navigation, chat request/response handling, source display, and API error states in the browser. Add automated tests when there is a concrete frontend/backend test setup; do not count an empty test discovery as coverage.

## Source of status

These implementation facts were recorded from the reviewed source snapshot and existing repository assessment. Check source and run appropriate checks before treating them as current verification. The accepted multi-user ADRs are deferred future direction, not evidence of implemented behavior.
