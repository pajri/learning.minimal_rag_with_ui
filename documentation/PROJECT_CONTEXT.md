# Project Context

**Last reviewed:** 2026-12-27

## Goal

Build a small, demonstrable general document RAG application. A Next.js UI lets a user upload PDF, DOCX, JSON, and TXT files about any topic, index them through FastAPI into ChromaDB, and chat over the current single corpus.

## MVP boundaries

- One local corpus; a new upload batch replaces the current index.
- No account system, authentication, PostgreSQL, KB sharing, or multi-user permissions.
- ChromaDB remains the vector store. FastAPI owns extraction, chunking, indexing, and question answering.
- `.docx` is the implemented Word format. Whether legacy `.doc` should also be supported remains open.

## Current repository

- `backend/`: FastAPI RAG service with ports/adapters, ChromaDB, embeddings, reranking, filters, and LLM adapters.
- `frontend/`: Next.js App Router UI with a header bar, central Chat/Upload workspace, and footer bar.
- `documentation/`: architecture, API contract, decisions, roadmap, and progress checkpoint.

The current RAG flow is input filtering → query expansion → Chroma chunk search → distance filtering/deduplication → reranking → prompt construction → Ollama generation → output filtering → answer and source chunks. The question-mapping collection is not used by the ask pipeline.

## Local configuration

Backend dependencies are in `backend/requirements.txt`; run the API from `backend/` with `uvicorn api.main:app --reload`. Chat also needs the local Ollama service and the model configured by `LANGUAGE_MODEL` (default `qwen3:1.7b`). Backend settings load `backend/.env`. Frontend dependencies and scripts are in `frontend/package.json`; set `NEXT_PUBLIC_RAG_API_URL` to the FastAPI base URL. FastAPI CORS uses `FRONTEND_ORIGIN` (default `http://localhost:3000`). Keep real credentials in untracked environment files.

## Further reading

- [ROADMAP.md](ROADMAP.md) — MVP steps.
- [CURRENT_STATE.md](progress/CURRENT_STATE.md) — verified status and limitations.
- [NEXT_STEPS.md](progress/NEXT_STEPS.md) — immediate work.
- [API_CONTRACT.md](api/API_CONTRACT.md) — current API behavior.
- [ARCHITECTURE.md](architecture/ARCHITECTURE.md) — component boundaries.
