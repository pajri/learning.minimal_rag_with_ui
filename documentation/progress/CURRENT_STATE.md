# Current State

**Checkpoint:** 2026-12-25

## Implemented in source

- FastAPI RAG backend with `/ingest`, `/ingest_file`, and `/ask`; ChromaDB document and question collections; existing filter, retrieval, reranking, and generation pipeline.
- Exact-origin frontend CORS configuration.
- Next.js general RAG workspace with Chat and Upload context tabs.
- `/ingest_upload` accepts multiple PDF, DOCX, JSON, or TXT files, extracts text, chunks the documents, clears the current corpus, and writes the new chunks. Frontend reports selection, progress, errors, and counts.
- Upload ingestion tests pass for replacement/counts and rejection of an empty batch without deleting existing vectors. Frontend Node tests cover workspace/upload wiring and API answer parsing.

## Remaining verification

- Browser integration and visual review remain unverified.
- `python-multipart` and `pypdf` are not present in the active Python interpreter; all three upload parser dependencies are declared in `backend/requirements.txt`. The backend API cannot be imported or exercised here until those requirements are installed in the intended environment.
- No live upload-to-Chroma-to-ask check has been performed.
- Backend imports take a long time in this global Python environment because `langchain_text_splitters` imports NLTK/SciPy, Transformers, PyTorch, and TensorFlow. Setting `USE_TF=0` avoids the TensorFlow branch; first import remains slow. This is an environment startup cost, not a failing test.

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
- From `backend/`, `$env:MPLCONFIGDIR = Join-Path $env:TEMP 'rag-mpl-cache'; $env:USE_TF = '0'; python -m unittest discover -s tests -v`: 3 passed (CORS and 2 upload-ingestion tests).

## Immediate checkpoint

Source implementation is in progress, not declared complete. See [NEXT_STEPS.md](NEXT_STEPS.md) for required checks and end-to-end verification. The current task is to verify the general RAG UI and upload → index → chat flow.
