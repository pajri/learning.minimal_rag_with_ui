# MVP Roadmap

**Last reviewed:** 2026-12-27
**Current phase:** Single-corpus upload, indexing, and chat MVP

| Step | Outcome | Status |
|---|---|---|
| 1. General RAG UI | Simple Next.js upload and chat workspace | Completed — header bar, central Chat/Upload area, and footer bar; 6 frontend tests, lint, typecheck, and production build pass; end-to-end UI verification is recorded in step 4 |
| 2. Upload and indexing | Upload PDF, DOCX, JSON, TXT; extract, chunk, and replace the Chroma corpus | Completed — actual FastAPI upload to temporary Chroma verified for all four formats; invalid file returns HTTP 400 |
| 3. RAG chat | Ask over the indexed corpus and display answer/source chunks | Completed — the owner confirmed the browser UI response; `/ask` returned a source-supported answer and four source chunks with `qwen3:1.7b` |
| 4. MVP verification | Run backend/frontend checks and verify upload → index → chat locally | Completed — frontend checks (6 tests), 18 backend tests, compile check, owner-confirmed browser chat, and owner-provided UI upload result (1 document, 66 chunks) verified |

## Exit criteria

- A user can upload supported files, see indexing completion, and ask questions about the indexed material.
- The UI explains that a new batch replaces the current corpus.
- Setup and known limitations are documented, and checks are reported accurately.

Do not start multi-user, auth, database, or sharing work within this MVP.
