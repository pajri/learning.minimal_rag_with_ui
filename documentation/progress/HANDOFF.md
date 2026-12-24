# Session Handoff

**Prepared:** 2026-12-25

Resume the general document RAG MVP in [PROJECT_CONTEXT.md](../PROJECT_CONTEXT.md). The two-tab Next.js workspace (Chat / Upload context) and FastAPI upload route for PDF, DOCX, JSON, and TXT are implemented in source. The current task is runtime verification; uploads replace the current single-corpus Chroma index.

Read [ROADMAP.md](../ROADMAP.md), [CURRENT_STATE.md](CURRENT_STATE.md), and [NEXT_STEPS.md](NEXT_STEPS.md). Frontend checks pass and all 10 backend unit tests pass, including positive PDF text extraction. API startup reached embedding initialization but the active environment could not download `BAAI/bge-small-en-v1.5` from Hugging Face. Install the backend requirements and make the model weights available, then verify API startup and upload → indexing → chat. Legacy `.doc` support is still an open product detail; `.docx` is currently supported.

Multi-user KBs, auth, PostgreSQL, and sharing remain outside MVP scope.
