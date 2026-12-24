# Project Context

**Last reviewed:** 2026-12-24  
**Purpose:** Compact, durable context for developers and LLMs joining this repository.

## Product goal

Build a multi-user Retrieval-Augmented Generation (RAG) application. Users organize source material into Knowledge Bases (KBs), share KBs and individual documents, and ask questions over only the content they are authorized to access.

The repository is a monorepo with an existing FastAPI RAG backend. The target product adds an independent Next.js frontend, PostgreSQL relational persistence, authentication, KB/document sharing, and permission-aware retrieval.

## Repository layout

```text
repository/
├── AGENTS.md
├── README.md
├── backend/
│   ├── api/
│   ├── application/
│   ├── domain/
│   ├── infrastructure/       # Python runtime adapters
│   ├── console/
│   ├── dataset/
│   ├── notebooks/
│   ├── sample_request/
│   └── requirements.txt
└── documentation/
    ├── api/
    ├── architecture/
    ├── decisions/
    └── progress/
```

`frontend/` does not exist yet. Root-level deployment/operations `infrastructure/` is reserved for future use and is distinct from `backend/infrastructure/`, the Python adapter package.

## Technology and architectural direction

| Concern | Direction | Status |
|---|---|---|
| Frontend | Next.js, independent application | Agreed; not created |
| Backend | FastAPI, independent application | Implemented |
| Backend architecture | Hexagonal Architecture | Existing structure; preserve |
| Relational data | PostgreSQL | Agreed target; not implemented |
| Vector store | ChromaDB | Implemented locally |
| LLM runtime | Ollama adapter | Implemented |
| Embeddings | Hugging Face/Sentence Transformers adapter | Implemented |
| Browser-to-API | Browser calls FastAPI directly; Next.js is not a BFF | Agreed |
| Authentication authority | FastAPI | Agreed target; not implemented |

## Current RAG behavior

The current backend exposes:
- `POST /ingest`: accepts serialized JSON strings for document and/or question data, clears both Chroma collections, then ingests supplied data.
- `POST /ingest_file`: clears both collections and loads configured local dataset files.
- `POST /ask`: runs input filtering, query expansion, Chroma document-chunk retrieval, distance filtering/deduplication, reranking, prompt construction, Ollama generation, output filtering, and returns an answer with source chunks.

The `rag_question` collection is populated during ingestion but is not used by the current query pipeline. Current ingestion is destructive at collection level and is not a multi-user ingestion contract. Retrieval has no user identity or permission scope.

## Product domain direction

Target concepts include `User`, `KnowledgeBase`, KB membership, `Document`, document-level permission, `DocumentChunk`, and authenticated refresh-token `Session`. `Conversation` and `Message` may be added if persisted chat history is required.

KB is the primary document organization and sharing boundary. Sharing is required at both KB and document level. Exact permission precedence, role capabilities, ownership rules, and whether document grants can expand access beyond KB membership remain open. See ADR-001.

## Authentication direction

Agreed direction:
- Public registration.
- FastAPI is the authority for authentication and authorization.
- Short-lived JWT access token held in browser memory, not localStorage.
- Opaque refresh token in an HTTP-only secure cookie.
- Refresh token stored as a hash in PostgreSQL and rotated on refresh.
- Multiple active sessions per user.

Token lifetimes, JWT claims/algorithm/key management, password hashing/policy, refresh-token reuse response, concurrent refresh handling, CSRF strategy, cookie attributes, CORS origins, email verification, recovery, and abuse controls must be finalized before production implementation. See ADR-002.

## Authorization and retrieval requirements

- FastAPI derives identity from a validated access token.
- FastAPI derives allowed KB/document scope from PostgreSQL and the authenticated user.
- Never trust client-supplied KB/document IDs as proof of access.
- Apply mandatory authorization constraints during vector candidate retrieval, not only after retrieving unrestricted content.
- Verify source-document access before returning citations/source chunks.
- Do not put unauthorized text into the LLM context.
- Fail closed when the access scope cannot be resolved.
- PostgreSQL is the relational source of truth; Chroma is a retrieval index, not the authority for permissions.

## Documentation map

- `AGENTS.md`: repository and LLM working instructions.
- `documentation/PROJECT_CONTEXT.md`: this overview.
- `documentation/ARCHITECTURE_DECISIONS.md`: index of durable decisions.
- `documentation/architecture/`: system, domain, frontend, backend, and migration design.
- `documentation/decisions/`: individual ADR records.
- `documentation/api/API_CONTRACT.md`: current routes and target API contract.
- `documentation/progress/PROGRESS.md`: existing project progress overview.
- `documentation/progress/CURRENT_STATE.md`: verified implementation checkpoint.
- `documentation/progress/NEXT_STEPS.md`: ordered backlog.
- `documentation/progress/HANDOFF.md`: instructions for resuming in a new LLM session.

## Working principles

1. Source code and tests establish what is implemented.
2. ADRs establish accepted architectural direction and rationale.
3. Progress documents describe the latest verified checkpoint.
4. Proposals must never be described as implemented.
5. Every meaningful task should leave a small, verified handoff.
