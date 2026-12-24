# MVP Roadmap

**Last reviewed:** 2026-12-25
**Current phase:** Single-corpus upload, indexing, and chat MVP

| Step | Outcome | Status |
|---|---|---|
| 1. General RAG UI | Next.js workspace for upload and chat | In Progress — lint, typecheck, tests, and build pass; browser visual/integration check remains |
| 2. Upload and indexing | Upload PDF, DOCX, JSON, TXT; extract, chunk, and replace the Chroma corpus | In Progress — source and unit tests pass; API runtime/integration awaits `python-multipart` and `pypdf` in the active environment |
| 3. RAG chat | Ask over the indexed corpus and display answer/source chunks | In Progress — existing `/ask` UI and API; end-to-end browser flow unverified |
| 4. MVP verification | Run backend/frontend checks and verify upload → index → chat locally | In Progress — frontend lint, typecheck, tests, build, backend unit tests, and compile check pass; live API/browser flow remains |

## Exit criteria

- A user can upload supported files, see indexing completion, and ask questions about the indexed material.
- The UI explains that a new batch replaces the current corpus.
- Setup and known limitations are documented, and checks are reported accurately.

Do not start multi-user, auth, database, or sharing work within this MVP.
