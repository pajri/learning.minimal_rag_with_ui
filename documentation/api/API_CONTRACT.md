# API Contract

Current backend routes are defined in `backend/api/routes.py`.

| Method and path | Request | Current behavior |
|---|---|---|
| `POST /ingest` | Optional `document` and `question` strings containing serialized JSON | Clears both Chroma collections, then parses and loads supplied data. Returns document, question, and chunk counts. |
| `POST /ingest_file` | No body | Clears both collections and loads configured local dataset files. |
| `POST /ingest_upload` | Multipart form with one or more `files` | Extracts PDF, DOCX, JSON, or TXT text, then replaces the single document corpus. Returns document/chunk counts and filenames. Invalid or empty text returns HTTP 400. |
| `POST /ask` | `{ "question": string }` (maximum 1,000 characters) | Applies filters and runs RAG. Returns an answer and source documents when available; rejected input returns HTTP 400. |

Responses use the generic `ApiResponse` envelope (`success`, `message`, optional `data`, optional `error`), except FastAPI validation/errors. `/ingest_upload` returns filename/count fields in `data`. It has no authentication or authorization.

## Frontend integration

The Next.js UI calls FastAPI directly. Set `NEXT_PUBLIC_RAG_API_URL` to the API base URL. CORS allows the exact `FRONTEND_ORIGIN` (default `http://localhost:3000`) without credentials. The upload route requires `python-multipart`, `pypdf`, and `python-docx` from `backend/requirements.txt`. The parser accepts a filename and bytes and raises `ValueError` for unsupported, unreadable, or textless files; the HTTP route maps these errors to 400.

## Limitations

- Each ingestion replaces the corpus; this endpoint does not append.
- Scanned/image-only PDFs may produce no text because OCR is not implemented.
- Legacy `.doc` files are not supported; Word upload means `.docx`.
- JSON files are indexed as formatted JSON text; there is no schema-specific extraction.
- Upload size limits, authentication, and permission checks are not implemented.
