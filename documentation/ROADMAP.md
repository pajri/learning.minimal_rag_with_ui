# MVP Roadmap

**Last reviewed:** 2026-12-27
**Current phase:** Single-corpus upload, indexing, and chat MVP

| Step | Outcome | Status |
|---|---|---|
| 1. General RAG UI | Next.js workspace for upload and chat | Completed — lint, typecheck, tests, and production build pass; browser integration is tracked in step 4 |
| 2. Upload and indexing | Upload PDF, DOCX, JSON, TXT; extract, chunk, and replace the Chroma corpus | Completed — actual FastAPI upload to temporary Chroma verified for all four formats; invalid file returns HTTP 400 |
| 3. RAG chat | Ask over the indexed corpus and display answer/source chunks | In Progress — `/ask` UI and API exist; route behavior and source serialization have unit coverage, but local Ollama is unavailable on port 11434, so model response and browser flow remain unverified |
| 4. MVP verification | Run backend/frontend checks and verify upload → index → chat locally | In Progress — frontend checks, 16 backend tests, compile check, and actual upload/index verified; model-backed chat and browser flow remain |

## Exit criteria

- A user can upload supported files, see indexing completion, and ask questions about the indexed material.
- The UI explains that a new batch replaces the current corpus.
- Setup and known limitations are documented, and checks are reported accurately.

Do not start multi-user, auth, database, or sharing work within this MVP.
