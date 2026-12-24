# Next Steps

See [ROADMAP.md](../ROADMAP.md) for the MVP sequence and [CURRENT_STATE.md](CURRENT_STATE.md) for verified implementation facts.

## Current task

Verify the general document RAG workspace and upload → index → chat flow. Frontend lint, typecheck, tests, and build now pass. In the intended backend environment, install `backend/requirements.txt`, isolate the slow/conflicting test import noted in `CURRENT_STATE.md`, run `python -m unittest discover -s tests -v`, check API startup, and verify the browser flow.

Exercise PDF, DOCX, JSON, TXT, invalid/empty files, and batch replacement. Verify the browser can upload, show success/error status, call `/ask`, and display returned source passages. Record exact commands/results in `CURRENT_STATE.md`.

Do not add multi-user or authentication features to this MVP.
