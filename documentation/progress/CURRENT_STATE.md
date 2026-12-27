# Current State

**Checkpoint:** 2026-12-27

## Implemented

- The FastAPI backend exposes `/ingest_upload` for PDF, DOCX, JSON, and TXT, replacing the single Chroma corpus with parsed and chunked content.
- The Next.js workspace has Chat and Upload context views. Chat submits questions and displays answers and source chunks; upload submits multipart `files` and displays indexing results/errors.
- The frontend layout has a header bar, central workspace with horizontal Chat/Upload controls, and a compact footer bar. The earlier marketing hero and vertical navigation rail were removed.
- Ollama defaults to the owner-selected `qwen3:1.7b` model.
- The owner confirmed a browser chat response with a supported answer and four source chunks from `machine_learning_knowledge.json`.

## Verification

- Frontend after the layout simplification: 6 tests, lint, typecheck, and production build passed.
- Backend: 18 tests and `python -m compileall -q api application domain infrastructure tests` passed in the prior checkpoint.
- Actual FastAPI upload was verified today using Node's native `FormData` to POST `backend/dataset/machine_learning_knowledge.json` to `/ingest_upload`, with a fresh temporary Chroma path: HTTP 200, one document, 66 chunks. This exercised the same multipart field used by the UI; it did not verify the browser's visible upload interaction.
- The owner then provided the upload result from the UI: `Ingestion completed`, one document, 66 chunks, `machine_learning_knowledge.json`. Together with the earlier owner-confirmed chat answer and sources, this verifies the upload → index → chat MVP flow.
- Earlier actual API checks covered PDF, DOCX, JSON, and TXT uploads and rejected legacy `.doc` with HTTP 400.
- A user-provided HAR showed browser `OPTIONS /ask` and `POST /ask` returning HTTP 200. Its response body was omitted; the separate owner-confirmed UI response verifies chat display.

## Remaining verification

- No MVP acceptance checks remain open. Browser automation was unavailable, so UI verification is based on the owner's provided upload result and chat response.

## Known limitations

- Upload replaces the single corpus and clears the question-mapping collection; it does not append.
- OCR, legacy `.doc`, upload size limits, accounts, and permissions are not implemented. Word support means `.docx`.
- Backend dependencies initialize at import time and model/provider imports make startup slow in this Python environment. `python-multipart`, `pypdf`, and `langchain-huggingface` are absent from its global interpreter; prior checks used temporary dependency copies.
- The legacy research notebook references absent `app.*` modules.

## Runtime note

The upload check used a temporary API process and temporary Chroma store. That API process was stopped after the request; Ollama remains running. The latest UI simplification changed frontend layout only, not the RAG API or backend behavior.
