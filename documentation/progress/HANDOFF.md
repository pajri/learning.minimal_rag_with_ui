# Session Handoff

**Prepared:** 2026-12-27

Resume the general document RAG MVP in [PROJECT_CONTEXT.md](../PROJECT_CONTEXT.md). The two-tab Next.js workspace (Chat / Upload context) and FastAPI upload route for PDF, DOCX, JSON, and TXT are implemented in source. The current task is runtime verification; uploads replace the current single-corpus Chroma index.

Read [ROADMAP.md](../ROADMAP.md), [CURRENT_STATE.md](CURRENT_STATE.md), and [NEXT_STEPS.md](NEXT_STEPS.md). The configured model is `qwen3:1.7b`, selected by the owner and verified with real upload and `/ask` requests against temporary Chroma. The owner confirmed the browser UI returned a supported answer with four sources from `machine_learning_knowledge.json`; HAR latency was about 81.7 seconds. Frontend chat input matches the backend's 1,000-character question limit; frontend tests (5), lint, typecheck, production build, and all 18 backend tests pass. Chat is complete; browser upload/index interaction is the remaining MVP verification. Ollama remains running; temporary API/frontend processes were stopped. Next use the Upload context view with a supported file and verify indexing, then ask a question and confirm its sources. Legacy `.doc` support remains open; `.docx` is supported.

Multi-user KBs, auth, PostgreSQL, and sharing remain outside MVP scope.
