# API Contract

## Status and conventions

This document separates routes verified in `backend/api/routes.py` from proposed routes. Current request models are in `backend/api/schemas/`; successful handlers return the generic `ApiResponse` shape. No auth/KB/document endpoints exist in source today. Proposed routes below are capability placeholders implied by the accepted architecture, not finalized endpoint names, payloads, status codes, or OpenAPI contract.

Base path: no router prefix is configured. FastAPI's interactive docs are normally exposed at `/docs`; current application has no explicit version prefix. No authentication dependency or response model declaration is attached to the routes.

## Implemented endpoints

| Method/path | Request | Current behavior | Response |
|---|---|---|---|
| `POST /ingest` | `IngestRequest`: optional `document` and `question` strings, each expected by service code to contain JSON text | Deletes all entries in both Chroma collections, parses supplied JSON, chunks documents, stores chunks and/or question mappings. | `ApiResponse` with counts `num_documents`, `num_questions`, `num_chunks`. |
| `POST /ingest_file` | No body | Deletes both collections, reads fixed repository dataset paths from settings base directory, ingests documents and question mappings. | `ApiResponse` with the same counts. |
| `POST /ask` | `AskRequest`: `{ "question": string }` | Filters input, executes RAG over document chunks when allowed, filters generated answer, returns source chunks. No user auth or permission filtering. | `ApiResponse` with `AskResponse`: question, answer, `source_documents` (`page_content`, `metadata`). Input rejection path returns HTTP 400 and error. Safe response, no-context, output-filter fallback, and normal success return HTTP 200 with the response envelope. |

`ApiResponse` fields: `success: bool`, `message: str`, `data` optional, `error` optional. `POST /ingest` currently treats the JSON payload values as serialized JSON strings, not nested JSON arrays/objects. The schemas do not declare response models on route decorators, so the shapes above describe handler return values rather than a separately enforced OpenAPI response schema.

### Known operational/security characteristics

- Ingestion clears the whole corresponding collections, including when optional payload fields are absent; it is not a safe multi-tenant ingestion contract.
- `/ingest` and `/ingest_file` have no authentication or authorization guard.
- `/ask` has no authentication, KB selector, document selector, or access-control scope.
- `source_documents.metadata` includes vector/source metadata such as IDs and, after retrieval, distance. No stable public metadata contract is declared.
- Error behavior for malformed JSON, storage/model failures, and missing configuration is not formalized by explicit route response models.

## Proposed endpoint capabilities (not implemented; shapes open)

The following route names are illustrative placeholders to make capability gaps visible. They are not commitments to exact URLs or payloads.

| Capability | Candidate route | Status / notes |
|---|---|---|
| Public account registration | `POST /auth/register` | Proposed. Public registration is agreed; fields, verification, response, and rate limits are open. |
| Login and session creation | `POST /auth/login` | Proposed. Must create one session; return short-lived access JWT and set opaque refresh cookie. Request/response details and expiry values are open. |
| Refresh/rotation | `POST /auth/refresh` | Proposed. Must validate cookie, rotate token, persist hash in PostgreSQL, and issue a new access token. Replay/concurrency semantics are open. |
| Logout current session | `POST /auth/logout` | Proposed. Must revoke the associated refresh session and clear cookie; exact semantics open. |
| Session management | `GET /auth/sessions`, `DELETE /auth/sessions/{session_id}` | Proposed. Multiple sessions are agreed; whether listing and per-session revocation are required is open. |
| KB/document/membership/permission operations | Route family not specified | Required capabilities follow ADR-001, but paths and CRUD semantics should be designed after policy decisions. |
| Permission-aware RAG ask | Existing `/ask` may be evolved or replaced | Must derive user scope server-side and enforce authorization for retrieved chunks and returned sources. Whether KB is selected in request or inferred from resource context is open. |

## Contract rules for future changes

- Do not present proposed endpoints as implemented until routes and schemas exist.
- Protected routes must identify authentication requirements and authorization behavior.
- Document how refresh cookies are set/cleared, including cookie attributes and CSRF defenses.
- Specify response schemas, status codes, pagination, and error codes in code and this document together.
- Ensure the ask/retrieval contract cannot let client-provided document IDs bypass server authorization.
