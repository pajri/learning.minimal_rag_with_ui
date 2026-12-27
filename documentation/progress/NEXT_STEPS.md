# Next Steps

See [ROADMAP.md](../ROADMAP.md) for the MVP sequence and [CURRENT_STATE.md](CURRENT_STATE.md) for verified implementation facts.

## Current task

Verify the general document RAG workspace and upload → index → chat flow. Frontend checks (5 tests) and all 18 backend tests pass. Actual upload and `/ask` were exercised with temporary Chroma: `qwen2:0.5b` returned an answer that contradicted its source; the configured `qwen3:1.7b` returned the supported answer with the source. The chat field caps questions at the backend's 1,000-character input limit. The active global Python interpreter lacks three declared upload dependencies, though temporary copies were used for verification.

The configured model is `qwen3:1.7b`. Chat is verified: the owner provided the browser UI response with a supported answer and four source chunks from `machine_learning_knowledge.json` (about 81.7 seconds). The remaining check is to use the Upload context view with a supported file, confirm indexing completion, then ask a question in Chat and confirm the answer/source display. Record the result in `CURRENT_STATE.md`.

Do not add multi-user or authentication features to this MVP.
