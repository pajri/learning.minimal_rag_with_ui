# Current State

**Checkpoint:** 2026-12-27

## Implemented in source

- FastAPI RAG backend with `/ingest`, `/ingest_file`, and `/ask`; ChromaDB document and question collections; existing filter, retrieval, reranking, and generation pipeline.
- Exact-origin frontend CORS configuration.
- Next.js general RAG workspace with Chat and Upload context tabs.
- `/ingest_upload` accepts multiple PDF, DOCX, JSON, or TXT files, extracts text, chunks the documents, clears the current corpus, and writes the new chunks. Frontend reports selection, progress, errors, and counts.
- Upload ingestion tests pass for replacement/counts and rejection of an empty batch without deleting existing vectors. Frontend Node tests cover workspace/upload wiring and API answer parsing.
- `/ask` route unit tests cover successful answer/source serialization, no-context fallback, safe input responses, rejected input, and rejected model output. These use stubbed services and do not verify model generation.
- The chat question field now caps input at the backend validator's 1,000-character limit and tells users about the limit.
- Ollama's configured default is `qwen3:1.7b`, selected by the project owner after an end-to-end comparison with `qwen2:0.5b`.

## Remaining verification

- The owner confirmed the answer/source response was copied from the browser UI, so chat display is verified. Browser upload/index interaction remains unverified. The HAR shows browser `OPTIONS /ask` and `POST /ask` both returned HTTP 200. The Next.js dev server also returned HTTP 200 for `/`. Playwright, Puppeteer, and the desktop browser-control runtime are unavailable; Edge headless DOM capture exited with code `-2147483645` after a fatal GPU-process error.
- `python-multipart`, `pypdf`, and `langchain-huggingface` are absent from the active global interpreter. They were installed only into a temporary directory for verification; the repository and global Python environment were not changed.
- Upload and `/ask` were verified through the actual FastAPI app with temporary Chroma storage. The configured `qwen2:0.5b` returned an incorrect temperature despite returning the matching source. A process-only `qwen3:1.7b` override returned the supported answer and source. Browser chat remains unverified.
- Ollama is available at `127.0.0.1:11434`; `qwen3:1.7b` is the configured default and was verified against the temporary test corpus.
- API startup and model initialization succeeded in offline mode using the locally cached embedding and reranker models. A fresh temporary Chroma path was used so existing vector data was not touched.
- Backend imports take a long time in this global Python environment because `langchain_text_splitters` imports NLTK/SciPy, Transformers, PyTorch, and TensorFlow. Setting `USE_TF=0` avoids the TensorFlow branch; first import remains slow. This is an environment startup cost, not a failing test.

## Known limitations

- Upload replaces the single document corpus and clears the question-mapping collection; it is not an append operation.
- Scanned PDFs may have no extractable text; OCR is not implemented. Legacy `.doc` is unsupported. JSON is indexed as formatted text.
- Upload size limits, auth, and permission controls are not implemented.
- Whether to support legacy `.doc` files in addition to `.docx` remains open; current upload UI/API supports `.docx` only.
- Backend dependencies are initialized at import time and can load heavyweight models. Existing RAG pipeline test coverage remains limited.
- The legacy research notebook references absent `app.*` modules.

## Verification completed

- `npm test` from `frontend/`: 5 passed, including chat input length alignment with the backend.
- `npm run lint` from `frontend/`: passed.
- `npm run typecheck` from `frontend/`: passed.
- `npm run build` from `frontend/`: passed; Next.js 16.5.3 statically generated `/` and `/_not-found`.
- `python -m compileall -q api application domain infrastructure tests` from `backend/`: passed.
- Backend full suite: `python -m unittest discover -s tests -v` passed, 18 tests (configuration default, CORS, ingestion replacement, upload parser, upload HTTP route, and `/ask` route behavior). Verification used a temporary `PYTHONPATH` for packages missing from the global interpreter, `USE_TF=0`, a temporary `MPLCONFIGDIR`, and a temporary YOLO config directory.
- `python .\tests\test_upload_parser.py -v` from `backend/`: 7 passed, including positive PDF extraction.

## Latest verification update

- Actual FastAPI app check uploaded TXT, JSON, DOCX, and PDF files to temporary Chroma storage: HTTP 200, 4 documents and 4 chunks returned.
- An unsupported `.doc` upload returned HTTP 400. OpenAPI exposed `/ingest_upload`.
- Backend compile check passes, and the full suite now has 18 passing tests, including the qwen3 default regression test and injected-service `/ingest_upload` and `/ask` route coverage.
- Frontend lint, typecheck, 5 tests, and production build pass after aligning the input limit with the backend.
- Real upload to temporary Chroma returned HTTP 200 with one document and one chunk. With `qwen2:0.5b`, `/ask` returned `-273.15 degrees Celsius` while its single source stated `0 degrees Celsius`.
- With an environment-only `LANGUAGE_MODEL=qwen3:1.7b` override and the same temporary corpus, `/ask` returned `0 degrees Celsius` and the matching source. A direct prompt check with qwen3 also returned the supported value.
- The project owner selected `qwen3:1.7b`; backend settings and the Ollama provider fallback now use it by default. Browser integration remains unverified.
- `npm run dev -- --hostname 127.0.0.1 --port 3000` served `/` with HTTP 200 (17,288 bytes). Headless Edge did not render the page because its GPU process failed; no browser automation package/runtime is installed. The temporary frontend process and Node workers were stopped.
- User-provided response copied from the browser UI for `What is machine learning?` contained a matching answer and four source chunks from `machine_learning_knowledge.json`. The HAR shows HTTP 200 and about 81.7 seconds latency. The owner confirmed this response came from the UI.
- Updated the roadmap, current state, next steps, and handoff with this checkpoint.

## Immediate checkpoint

Source implementation is in progress, not declared complete. See [NEXT_STEPS.md](NEXT_STEPS.md) for required checks and end-to-end verification. The current task is to verify the general RAG UI and upload → index → chat flow.
