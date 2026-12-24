# Next Steps

See [ROADMAP.md](../ROADMAP.md) for the MVP sequence and [CURRENT_STATE.md](CURRENT_STATE.md) for verified implementation facts.

## Current task

Verify the general document RAG workspace and upload → index → chat flow. Frontend lint, typecheck, tests, and build pass; all 10 backend unit tests pass. In the intended Python environment, install `backend/requirements.txt` and make the configured Hugging Face embedding/reranker model files available. Then start FastAPI and verify PDF, DOCX, JSON, and TXT upload, Chroma replacement, and `/ask` in the browser. The current environment cannot reach `huggingface.co` to download the embedding model.

Exercise PDF, DOCX, JSON, TXT, invalid/empty files, and batch replacement. Verify the browser can upload, show success/error status, call `/ask`, and display returned source passages. Record exact commands/results in `CURRENT_STATE.md`.

Do not add multi-user or authentication features to this MVP.
