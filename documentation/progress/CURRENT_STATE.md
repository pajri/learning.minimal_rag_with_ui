# Current State

**Checkpoint:** 2026-12-24

## Implemented in source

- FastAPI RAG backend with `/ingest`, `/ingest_file`, and `/ask`; ChromaDB document and question collections; existing filter, retrieval, reranking, and generation pipeline.
- Exact-origin frontend CORS configuration.
- Next.js general RAG workspace with Chat and Upload context tabs.
- `/ingest_upload` accepts multiple PDF, DOCX, JSON, or TXT files, extracts text, chunks the documents, clears the current corpus, and writes the new chunks. Frontend reports selection, progress, errors, and counts.
- Upload ingestion tests have been added for replacement/counts and rejection of an empty batch without deleting existing vectors. Frontend Node tests cover workspace/upload wiring and API answer parsing.

## Not yet verified

- Frontend lint, TypeScript check, production build, and Node tests have passed. Browser integration and visual review remain unverified.
- `python-multipart` and `pypdf` were not present in the active Python interpreter at inspection time; they and `python-docx` are now declared in `backend/requirements.txt`. Backend tests and API import need to be run in the intended environment after dependency installation.
- No live upload-to-Chroma-to-ask check has been performed.
- Backend test execution did not complete: `python -m unittest discover -s tests -v` remained in import/startup without output and was stopped; direct test invocation encountered a global `tests` package collision, and a corrected direct run loaded TensorFlow then was stopped after prolonged initialization. The cause of the slow import is not isolated.

## Known limitations

- Upload replaces the single document corpus and clears the question-mapping collection; it is not an append operation.
- Scanned PDFs may have no extractable text; OCR is not implemented. Legacy `.doc` is unsupported. JSON is indexed as formatted text.
- Upload size limits, auth, and permission controls are not implemented.
- Whether to support legacy `.doc` files in addition to `.docx` remains open; current upload UI/API supports `.docx` only.
- Backend dependencies are initialized at import time and can load heavyweight models. Existing RAG pipeline test coverage remains limited.
- The legacy research notebook references absent `app.*` modules.

## Verification completed

- `node --test tests/*.test.mjs` from `frontend/`: 4 passed.
- `npm run lint` from `frontend/`: passed.
- `npm run typecheck` from `frontend/`: passed.
- `npm test` from `frontend/`: 4 passed.
- `npm run build` from `frontend/`: passed; Next.js 16.5.3 statically generated `/` and `/_not-found`.
- `python -m compileall -q api application domain infrastructure tests` from `backend/`: passed.

## Immediate checkpoint

Source implementation is in progress, not declared complete. See [NEXT_STEPS.md](NEXT_STEPS.md) for required checks and end-to-end verification. The current task is to verify the general RAG UI and upload → index → chat flow.
