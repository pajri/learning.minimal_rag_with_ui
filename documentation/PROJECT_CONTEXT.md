# Project Context

**Last reviewed:** 2026-12-24

## Goal

Build a polished CV and project portfolio with a RAG assistant that can answer questions about the portfolio owner's experience and projects. The MVP uses a Next.js frontend and the existing FastAPI backend. Keep the MVP small and demonstrable.

## MVP scope

- Public portfolio pages for CV and selected projects.
- A chat interface that sends questions to the existing FastAPI `/ask` endpoint and presents its answer and source chunks.
- The existing single-corpus ingestion workflow for portfolio material.
- No user accounts, KB sharing, document permissions, PostgreSQL, or multi-user authorization in the MVP.

The last item is a scope boundary for this MVP, not a claim that those features could never be added.

## Current repository

- `backend/`: implemented FastAPI RAG service with ChromaDB, embeddings, reranking, filters, and LLM adapters.
- `frontend/`: initial Next.js App Router shell added; dependency installation and build remain unverified.
- `documentation/`: project guidance, API notes, architecture, decisions, and progress.

The backend currently exposes `POST /ingest`, `POST /ingest_file`, and `POST /ask`. Ingestion clears both Chroma collections. The question-mapping collection is populated but is not used by the ask pipeline. Retrieval has no user or permission scope.

## MVP architecture

The browser uses Next.js for portfolio pages and the RAG chat. Next.js calls FastAPI directly. FastAPI remains responsible for ingestion and question answering. ChromaDB remains the current vector store. Do not add PostgreSQL or authentication for the MVP.

Current RAG flow: input filtering → query expansion → Chroma chunk search → distance filtering and deduplication → reranking → prompt construction → Ollama generation → output filtering → answer and source chunks.

## Stack and local configuration

The backend dependencies are listed in `backend/requirements.txt`. The current stack includes FastAPI, LangChain, ChromaDB, Sentence Transformers/Hugging Face, Ollama, and Pydantic Settings. Backend settings load `backend/.env`; current settings include `BASE_DIR`, `CHROMA_PERSIST_DIR`, `EMBEDDING_MODEL`, `LANGUAGE_MODEL`, `DEEPSEEK_API_KEY`, and `OPENAI_API_KEY`. The tracked `backend/.env.example` provides placeholder API key entries. Keep real credentials in the untracked local `.env`.

The frontend dependency manifest selects Next.js, React, TypeScript, and ESLint. Styling uses local CSS and system fonts; no UI component library is added.

## Deferred direction

The earlier multi-user KB, sharing, authentication, PostgreSQL, and session designs are deferred and are not MVP requirements. Their ADRs are retained as future reference, not active implementation instructions.

## Further reading

- [ROADMAP.md](ROADMAP.md): short MVP sequence.
- [CURRENT_STATE.md](progress/CURRENT_STATE.md): verified implementation status and limitations.
- [NEXT_STEPS.md](progress/NEXT_STEPS.md): next actionable task.
- [API_CONTRACT.md](api/API_CONTRACT.md): current backend routes.
- [ARCHITECTURE.md](architecture/ARCHITECTURE.md): current backend and MVP boundary.
