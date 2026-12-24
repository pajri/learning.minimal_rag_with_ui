# API Contract

This file describes routes found in the current backend source. It does not define a future multi-user API.

| Method and path | Request | Current behavior |
|---|---|---|
| `POST /ingest` | Optional `document` and `question` strings containing serialized JSON | Clears both Chroma collections, then parses and loads supplied data. Returns document, question, and chunk counts. |
| `POST /ingest_file` | No body | Clears both collections and loads configured local dataset files. Returns ingestion counts. |
| `POST /ask` | `{ "question": string }` | Applies filters and runs the RAG pipeline. Returns an answer and source documents when available. Rejected input returns HTTP 400; other documented response branches return HTTP 200. |

Responses use the generic `ApiResponse` envelope (`success`, `message`, optional `data`, optional `error`). Routes do not declare explicit response models. See `backend/api/routes.py` and the schemas under `backend/api/schemas/` for source details.

## MVP frontend integration

The portfolio chat can call `POST /ask` directly and display the returned answer and source documents. There is no authentication or authorization in the current API. Do not send secrets from the browser.

## Known limitations

- Ingestion clears both collections and is intended for the current single-corpus workflow.
- The API has no authentication, KB scope, or permission checks.
- Malformed input and infrastructure failure contracts are not fully formalized.
