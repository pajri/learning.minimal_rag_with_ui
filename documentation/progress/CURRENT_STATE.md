# Current State

**Checkpoint:** 2026-12-24

## Implemented

- FastAPI backend under `backend/`, organized into `api/`, `application/`, `domain/`, and `infrastructure/` packages.
- `POST /ingest` and `POST /ingest_file` load document and question-mapping data into ChromaDB.
- `POST /ask` runs the existing RAG pipeline and returns an answer with source chunks.
- Ollama generation, Hugging Face embeddings, ChromaDB, cross-encoder reranking, and input/output filtering are wired in the current API composition.

## In progress

- A responsive Next.js App Router portfolio page shell is present under `frontend/`. Profile/CV details are explicit placeholders; the featured project description reflects the current RAG backend.
- A small Node built-in test suite covers navigation anchors and required portfolio content fields.

## Not implemented

- Finalized personal CV/project content and portfolio-specific ingestion data.
- Browser chat integration with `/ask`.
- PostgreSQL, user accounts, authentication, KBs, sharing, and permission-aware retrieval. These are outside the MVP scope.

## Known limits

- Ingestion deletes both Chroma collections before loading; this is suitable only for the current single-corpus workflow.
- Question mappings are ingested but not queried by the ask pipeline.
- Dependencies are constructed at import time and may initialize heavyweight models during startup.
- No backend automated test suite was found; earlier backend test discovery found zero tests. Full backend startup and end-to-end flows were not verified in the latest documentation review.
- The research notebook uses legacy `app.*` imports that do not match the current package layout.
- Frontend packages are declared, but install/build/lint/typecheck have not completed. `npm install` failed while fetching `@types/node` from `registry.npmjs.org` with `EACCES`; offline install reported npm cache access `EPERM` and missing cached registry entries. No lockfile was generated.

## MVP verification plan

Frontend content tests passed with `node --test tests/*.test.mjs` (3 tests). Once dependencies are available, run frontend lint, typecheck, and production build. For the MVP, also check portfolio navigation, chat request/response handling, source display, and API error states in the browser.

## Source of status

These implementation facts were recorded from the reviewed source snapshot and existing repository assessment. Check source and run appropriate checks before treating them as current verification. The accepted multi-user ADRs are deferred future direction, not evidence of implemented behavior.
