# Next Steps

See [ROADMAP.md](../ROADMAP.md) for the MVP sequence and [CURRENT_STATE.md](CURRENT_STATE.md) for verified implementation facts.

## Current task

Verify the general document RAG workspace and upload → index → chat flow. Frontend lint, typecheck, tests, and build pass, and the three backend unit tests pass. First install `backend/requirements.txt` in the intended Python environment (the active interpreter lacks `python-multipart` and `pypdf`), then start FastAPI and verify PDF, DOCX, JSON, and TXT upload, Chroma replacement, and `/ask` in the browser.

Exercise PDF, DOCX, JSON, TXT, invalid/empty files, and batch replacement. Verify the browser can upload, show success/error status, call `/ask`, and display returned source passages. Record exact commands/results in `CURRENT_STATE.md`.

Do not add multi-user or authentication features to this MVP.
