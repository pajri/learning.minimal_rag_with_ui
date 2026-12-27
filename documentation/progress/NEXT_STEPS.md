# Next Steps

See [ROADMAP.md](../ROADMAP.md) for the MVP sequence and [CURRENT_STATE.md](CURRENT_STATE.md) for verified implementation facts.

## Current task

Verify the general document RAG workspace and upload → index → chat flow. Frontend checks (5 tests) and all 18 backend tests pass. Actual upload and `/ask` were exercised with temporary Chroma: `qwen2:0.5b` returned an answer that contradicted its source; the configured `qwen3:1.7b` returned the supported answer with the source. The chat field caps questions at the backend's 1,000-character input limit. The active global Python interpreter lacks three declared upload dependencies, though temporary copies were used for verification.

The configured model is now `qwen3:1.7b`, selected by the project owner and verified through the real API path. The Next.js page returned HTTP 200, but browser interaction was blocked because headless Edge failed with a GPU-process error and browser automation tooling is unavailable. Manually start FastAPI and Next.js, then verify browser upload, chat, and source display. Record exact commands/results in `CURRENT_STATE.md`.

Do not add multi-user or authentication features to this MVP.
