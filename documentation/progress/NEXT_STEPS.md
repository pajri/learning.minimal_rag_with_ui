# Next Steps

See [ROADMAP.md](../ROADMAP.md) for the MVP sequence and [CURRENT_STATE.md](CURRENT_STATE.md) for verified implementation facts.

## Current task

Verify the general document RAG workspace and upload → index → chat flow. Frontend checks and all 12 backend tests pass; actual FastAPI upload/indexing to temporary Chroma is verified. Next, install `backend/requirements.txt` in the intended Python environment, start Ollama on port 11434 with the configured `qwen2:0.5b` model available, then run FastAPI and verify `/ask` and source display in the browser. The active global Python interpreter lacks three declared upload dependencies, though temporary copies were used for verification.

Verify browser upload status, `/ask`, and returned source passages. Record exact commands/results in `CURRENT_STATE.md`.

Do not add multi-user or authentication features to this MVP.
