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
- `python-multipart`, `pypdf`, and `langchain-huggingface` are absent from the active global interpreter. They were installed only into a temporary directory for parser/unit verification; the repository and global Python environment were not changed.
- No live upload-to-Chroma-to-ask check has been performed.
- API startup was attempted with temporary upload dependencies and Chroma pointed to a fresh temporary path. Startup reached Hugging Face embedding initialization, then failed because it could not fetch `BAAI/bge-small-en-v1.5` model files from `huggingface.co` under the current network restrictions.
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
- Backend full suite: `python -m unittest discover -s tests -v` passed, 10 tests (CORS, ingestion replacement, and upload parser). Verification used a temporary `PYTHONPATH` for packages missing from the global interpreter, `USE_TF=0`, and a temporary `MPLCONFIGDIR`.
- `python .\tests\test_upload_parser.py -v` from `backend/`: 7 passed, including positive PDF extraction.

## Latest verification update

- Added a positive PDF text extraction case to `backend/tests/test_upload_parser.py`; all 7 parser tests and all 10 backend tests pass.
- Recompiled backend modules successfully.
- Updated this checkpoint, roadmap, and handoff with the latest verification and model-download blocker.

## Immediate checkpoint

Source implementation is in progress, not declared complete. See [NEXT_STEPS.md](NEXT_STEPS.md) for required checks and end-to-end verification. The current task is to verify the general RAG UI and upload → index → chat flow.
