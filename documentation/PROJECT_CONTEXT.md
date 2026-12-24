# Project Context

**Last reviewed:** 2026-12-24  
**Purpose:** Stable, compact context for developers and LLMs joining this repository.

## Product goal

Build a multi-user Retrieval-Augmented Generation (RAG) application. Users organize source material into Knowledge Bases (KBs), share KBs and individual documents, and ask questions over only the content they are authorized to access.

The repository currently contains a FastAPI RAG backend. The target product adds an independent Next.js frontend, PostgreSQL relational persistence, authentication, KB/document sharing, and permission-aware retrieval.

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
    ├── history/
    └── progress/
```

`frontend/` does not exist in the reviewed source snapshot. Root-level deployment/operations `infrastructure/` is reserved for future use and is distinct from `backend/infrastructure/`, the Python adapter package.

## Technology and architectural direction

| Concern | Direction | Status |
|---|---|---|
| Frontend | Next.js, independent application | Accepted direction; not created |
| Backend | FastAPI | Implemented |
| Backend architecture | Hexagonal Architecture | Existing package structure; preserve and continue refining boundaries |
| Relational data | PostgreSQL | Accepted target; not implemented |
| Vector store | ChromaDB | Implemented locally; no multi-user authorization scope |
| Embeddings | Hugging Face/Sentence Transformers adapter | Implemented |
| LLM generation | Ollama adapter selected in current API wiring | Implemented |
| Reranking | Sentence Transformers cross-encoder adapter | Implemented |
| Browser-to-API | Browser calls FastAPI directly; Next.js is not a BFF | Accepted direction |
| Authentication authority | FastAPI | Accepted target; not implemented |

## Current RAG behavior

The current backend exposes three routes:
- `POST /ingest`: accepts optional `document` and `question` strings. The service expects each supplied string to contain serialized JSON. It clears both Chroma collections before loading the supplied data.
- `POST /ingest_file`: clears both Chroma collections and loads the configured local document and question-mapping datasets.
- `POST /ask`: accepts a question, applies input filtering, expands the query, retrieves document chunks from Chroma, filters by distance, deduplicates and reranks the chunks, builds the prompt, invokes the configured Ollama model, applies output filtering, and returns the answer and source chunks.

The question-mapping collection is populated during ingestion but is not used by the current question-answering retrieval path. Current retrieval has no authenticated user identity, KB scope, or permission filter. Whole-collection deletion during ingestion is destructive and is not suitable as a multi-user or incremental-ingestion design.

For exact route schemas and response branches, see [`api/API_CONTRACT.md`](api/API_CONTRACT.md). For verified implementation details and validation limits, see [`progress/CURRENT_STATE.md`](progress/CURRENT_STATE.md).

## Product domain direction

Target concepts include `User`, `KnowledgeBase`, KB membership, `Document`, document-level permission, `DocumentChunk`, and authenticated refresh-token `Session`. `Conversation` and `Message` may be introduced if persisted chat history is required.

KB is the primary document organization and sharing boundary. Both KB-level membership and document-level sharing are required capabilities. Exact ownership rules, role capabilities, permission precedence, document-to-KB cardinality, and whether direct document grants can expand access beyond KB membership remain open in [ADR-001](decisions/ADR-001-kb-and-sharing.md).

## Authentication direction

The accepted high-level direction is:
- Public registration.
- FastAPI is the authority for authentication and authorization.
- Short-lived access JWT held in browser memory, not localStorage.
- Opaque refresh token delivered through an HTTP-only secure cookie.
- Refresh-token hash and session state stored in PostgreSQL; refresh tokens rotate.
- Multiple active sessions per user.

Token lifetimes, JWT claims/algorithm/key management, password hashing/policy, refresh-token replay and concurrency behavior, CSRF strategy, cookie attributes, CORS origins, email verification, account recovery, and abuse controls remain open in [ADR-002](decisions/ADR-002-authentication-and-sessions.md).

## Authorization and retrieval requirements

- FastAPI derives identity from a validated access token.
- FastAPI derives allowed KB/document scope from trusted persisted authorization data and the authenticated user.
- Never trust client-supplied KB/document IDs as proof of access.
- Apply mandatory authorization constraints during vector candidate retrieval; do not retrieve unrestricted private content and rely only on post-filtering.
- Verify source-document access before returning citations/source chunks.
- Do not put unauthorized text into the LLM context.
- Fail closed when the access scope cannot be resolved.
- PostgreSQL is the relational source of truth; Chroma is a retrieval index, not the authority for permissions.

## Documentation map

- Root `AGENTS.md`: permanent repository rules, LLM reading order, task workflow, and phase-transition controls.
- `ROADMAP.md`: authoritative project phases, current phase/status, dependencies, and exit criteria.
- `PROJECT_CONTEXT.md`: this stable product and repository overview.
- `progress/CURRENT_STATE.md`: verified implementation facts, completed-work summary, and known limitations.
- `progress/NEXT_STEPS.md`: ordered tasks for the active phase.
- `progress/HANDOFF.md`: concise instructions for resuming the current task in a new LLM session.
- `ARCHITECTURE_DECISIONS.md`: decision index; detailed rationale belongs in each ADR.
- `decisions/`: individual architecture decision records.
- `architecture/`: system, backend, domain, and frontend architecture.
- `api/API_CONTRACT.md`: source-verified current routes and proposed target API capabilities.
- `history/`: historical records; not required reading for every task.
- `diagram.drawio` and `ask_diagram.jpg`: architecture and RAG-flow diagrams.

## Working principles

1. Source code and test results establish what is implemented.
2. Accepted ADRs establish approved architectural decisions and rationale.
3. The roadmap establishes phase status; the current-state document establishes verified implementation facts.
4. Proposals must never be described as implemented.
5. If documents conflict, report the conflict instead of silently choosing a source.
