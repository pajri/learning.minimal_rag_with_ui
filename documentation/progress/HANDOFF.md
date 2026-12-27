# Session Handoff

**Prepared:** 2026-12-27

Resume the general document RAG MVP in [PROJECT_CONTEXT.md](../PROJECT_CONTEXT.md). The two-tab Next.js workspace (Chat / Upload context) and FastAPI upload route for PDF, DOCX, JSON, and TXT are implemented in source. The current task is runtime verification; uploads replace the current single-corpus Chroma index.

Read [ROADMAP.md](../ROADMAP.md), [CURRENT_STATE.md](CURRENT_STATE.md), and [NEXT_STEPS.md](NEXT_STEPS.md). Frontend checks and all 16 backend tests pass; API startup and actual upload/indexing into temporary Chroma pass. Four `/ask` route tests now cover answer/source serialization and filter branches with stubbed services. The active global Python interpreter lacks three declared upload dependencies, which were supplied temporarily for verification. Ollama is unavailable on port 11434, so model-backed `/ask` and browser chat remain unverified. Install backend requirements in the intended environment, start Ollama with `qwen2:0.5b`, then verify a real `/ask` response and source display in the browser. Legacy `.doc` support remains open; `.docx` is supported.

Multi-user KBs, auth, PostgreSQL, and sharing remain outside MVP scope.
