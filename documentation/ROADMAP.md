# MVP Roadmap

**Last reviewed:** 2026-12-27
**Current phase:** Single-corpus upload, indexing, and chat MVP

| Step | Outcome | Status |
|---|---|---|
| 1. General RAG UI | Next.js workspace for upload and chat | Completed — lint, typecheck, tests, and production build pass; browser integration is tracked in step 4 |
| 2. Upload and indexing | Upload PDF, DOCX, JSON, TXT; extract, chunk, and replace the Chroma corpus | Completed — actual FastAPI upload to temporary Chroma verified for all four formats; invalid file returns HTTP 400 |
| 3. RAG chat | Ask over the indexed corpus and display answer/source chunks | In Progress — `qwen3:1.7b` is the configured default and returned a source-supported answer in the real API check; browser flow remains unverified |
| 4. MVP verification | Run backend/frontend checks and verify upload → index → chat locally | In Progress — frontend checks (5 tests), 18 backend tests, compile check, and real API upload/chat with `qwen3:1.7b` verified; Next.js page returns HTTP 200, but browser interaction remains unverified because headless Edge failed and browser automation tooling is unavailable |

## Exit criteria

- A user can upload supported files, see indexing completion, and ask questions about the indexed material.
- The UI explains that a new batch replaces the current corpus.
- Setup and known limitations are documented, and checks are reported accurately.

Do not start multi-user, auth, database, or sharing work within this MVP.
