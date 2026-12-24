# Backend Architecture

## Status

The current backend is a single FastAPI application. It already has recognizable hexagonal elements, but the domain/application split is incomplete: several domain services use LangChain `Document`, and FastAPI dependency wiring constructs infrastructure at module import. Authentication, PostgreSQL, KBs, sharing, and permission-scoped retrieval are absent.

The Python application now lives under `backend/`; shared docs remain at root. The move and path-sensitive updates are recorded in [MONOREPO_MIGRATION_RECORD.md](../history/MONOREPO_MIGRATION_RECORD.md).

## Current structure (implemented)

- `backend/api/`: FastAPI app, routes, request/response schemas, and DI wiring.
- `backend/application/`: ingestion, filtering, and RAG use-case services; DTOs; pipeline factory.
- `backend/domain/`: pipeline and context models, pipeline steps, chunking/retrieval/prompt/text services, and ports for LLM, embedding, vector store, reranking, and content filters.
- `backend/infrastructure/`: Chroma vector-store adapter, Hugging Face embeddings, Ollama/OpenAI/DeepSeek integrations, cross-encoder reranker, and filter adapters.

Current adapters: Ollama is selected for generation; Hugging Face embeddings and Chroma are used by the active pipeline; OpenAI moderation is wired into filtering; cross-encoder reranking is wired. DeepSeek and OpenAI generation adapters exist but are not selected in current API wiring.

## Current HTTP and persistence behavior

See [API_CONTRACT.md](../api/API_CONTRACT.md) for the current route contract. `backend/api/dependencies.py` creates global adapters/services during import. Chroma uses local persistence under `backend/chroma_db/` when launched from `backend/`; the application has no PostgreSQL dependency/configuration. Ingestion clears both Chroma collections before loading. Retrieval queries only document chunks with `k=3` and a distance threshold of `0.5`, without metadata authorization filters.

## Target hexagonal direction (agreed plus proposed detail)

- **Driving adapter:** FastAPI routes map HTTP requests to application use cases and map results to HTTP responses.
- **Application:** use cases coordinate registration, login/refresh/session management, KB/document operations, ingestion, and asking; ports describe persistence, token, and retrieval needs.
- **Domain:** business concepts and authorization policy for users, KBs, documents, memberships/permissions, and sessions. Keep framework/vendor dependencies out of core policy where practical.
- **Driven adapters:** PostgreSQL repositories, Chroma vector search, token/password services, embedding/model providers, and other external systems implement application/domain ports.

The exact port boundaries and whether token signing/password hashing are application services or dedicated adapters remain design choices. PostgreSQL is the agreed relational database; ChromaDB remains the agreed vector database.

## Required changes before multi-user RAG is safe

1. Define KB/document identifiers and access rules in the domain/application layer.
2. Persist users, KB/document relationships, memberships, direct permissions, and refresh sessions in PostgreSQL.
3. Authenticate requests in FastAPI; protect all private routes.
4. Extend retrieval so authorized document scope constrains candidate search; validate returned chunk ownership/KB association before prompt construction.
5. Replace whole-collection destructive ingestion with scoped, authorized operations and define deletion/index consistency behavior.
6. Add the separate Next.js client and configure browser/API origins, CORS, and cookie protections.
7. Move resource construction out of import-time globals into an explicit FastAPI lifespan/composition root (proposed improvement; not an agreed product feature).

No item in this list is claimed to be implemented.
