# Next Steps

See [ROADMAP.md](../ROADMAP.md) for the MVP sequence and [CURRENT_STATE.md](CURRENT_STATE.md) for verified implementation facts.

## Current task

Verify the general document RAG workspace and upload → index → chat flow. Frontend checks and all 16 backend tests pass; actual FastAPI upload/indexing to temporary Chroma is verified. The active global Python interpreter lacks three declared upload dependencies, though temporary copies were used for verification.

The `/ask` route now has unit coverage for response/source serialization and filter branches, but this does not exercise Ollama or the browser. Once the intended Python environment has `backend/requirements.txt` installed and Ollama is listening on port 11434 with `qwen2:0.5b` available, start FastAPI and verify a real `/ask` response plus source display in the browser. Record exact commands/results in `CURRENT_STATE.md`.

Do not add multi-user or authentication features to this MVP.
