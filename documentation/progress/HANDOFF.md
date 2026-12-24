# Session Handoff

**Prepared:** 2026-12-25

Resume the general document RAG MVP in [PROJECT_CONTEXT.md](../PROJECT_CONTEXT.md). The two-tab Next.js workspace (Chat / Upload context) and FastAPI upload route for PDF, DOCX, JSON, and TXT are implemented in source. The current task is runtime verification; uploads replace the current single-corpus Chroma index.

Read [ROADMAP.md](../ROADMAP.md), [CURRENT_STATE.md](CURRENT_STATE.md), and [NEXT_STEPS.md](NEXT_STEPS.md). Frontend lint, typecheck, tests, and production build pass; all 3 backend unit tests pass with `USE_TF=0`. Install the backend requirements in the intended Python environment because `python-multipart` and `pypdf` are missing from the currently active interpreter, then verify API startup and upload → indexing → chat. Legacy `.doc` support is still an open product detail; `.docx` is currently supported.

Multi-user KBs, auth, PostgreSQL, and sharing remain outside MVP scope.
