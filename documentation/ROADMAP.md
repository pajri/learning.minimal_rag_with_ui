# MVP Roadmap

**Last reviewed:** 2026-12-24  
**Current phase:** Single-corpus upload, indexing, and chat MVP

| Step | Outcome | Status |
|---|---|---|
| 1. General RAG UI | Next.js workspace for upload and chat | In Progress — lint, typecheck, tests, and build pass; browser visual/integration check remains |
| 2. Upload and indexing | Upload PDF, DOCX, JSON, TXT; extract, chunk, and replace the Chroma corpus | In Progress — API and UI source added; backend dependencies and integration unverified |
| 3. RAG chat | Ask over the indexed corpus and display answer/source chunks | In Progress — existing `/ask` UI and API; end-to-end browser flow unverified |
| 4. MVP verification | Run backend/frontend checks and verify upload → index → chat locally | Not Started |

## Exit criteria

- A user can upload supported files, see indexing completion, and ask questions about the indexed material.
- The UI explains that a new batch replaces the current corpus.
- Setup and known limitations are documented, and checks are reported accurately.

Do not start multi-user, auth, database, or sharing work within this MVP.
