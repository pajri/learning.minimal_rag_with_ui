# Session Handoff

**Prepared:** 2026-12-24

Resume the general document RAG MVP in [PROJECT_CONTEXT.md](../PROJECT_CONTEXT.md). The current in-progress step adds a two-tab Next.js workspace (Chat / Upload context) and a FastAPI route for PDF, DOCX, JSON, and TXT files. Upload replaces the current single-corpus Chroma index.

Read [ROADMAP.md](../ROADMAP.md), [CURRENT_STATE.md](CURRENT_STATE.md), and [NEXT_STEPS.md](NEXT_STEPS.md). Frontend lint, typecheck, tests, and production build have passed. Continue by resolving backend test/import setup, installing backend requirements in the intended environment, then verifying API startup and upload → indexing → chat. Legacy `.doc` support is still an open product detail; `.docx` is currently supported.

Multi-user KBs, auth, PostgreSQL, and sharing remain outside MVP scope.
