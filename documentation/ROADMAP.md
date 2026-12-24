# MVP Roadmap

**Last reviewed:** 2026-12-25
**Current phase:** Single-corpus upload, indexing, and chat MVP

| Step | Outcome | Status |
|---|---|---|
| 1. General RAG UI | Next.js workspace for upload and chat | Completed — lint, typecheck, tests, and production build pass; browser integration is tracked in step 4 |
| 2. Upload and indexing | Upload PDF, DOCX, JSON, TXT; extract, chunk, and replace the Chroma corpus | In Progress — source and unit tests pass; API integration awaits the full backend environment and locally available Hugging Face model weights |
| 3. RAG chat | Ask over the indexed corpus and display answer/source chunks | In Progress — existing `/ask` UI and API; end-to-end browser flow unverified |
| 4. MVP verification | Run backend/frontend checks and verify upload → index → chat locally | In Progress — frontend checks, 10 backend tests, and compile check pass; live API/browser flow awaits backend model availability |

## Exit criteria

- A user can upload supported files, see indexing completion, and ask questions about the indexed material.
- The UI explains that a new batch replaces the current corpus.
- Setup and known limitations are documented, and checks are reported accurately.

Do not start multi-user, auth, database, or sharing work within this MVP.
