# Architecture Decisions

## MVP decisions

- Keep the existing FastAPI RAG backend.
- Add a separate Next.js frontend for the public CV/project portfolio.
- Use the existing single-corpus ChromaDB workflow for portfolio Q&A.
- Keep accounts, PostgreSQL, KB sharing, and authorization out of the MVP.

The deferred multi-user decisions are summarized in [ADR-001](decisions/ADR-001-kb-and-sharing.md) and [ADR-002](decisions/ADR-002-authentication-and-sessions.md). See [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) for scope and [ROADMAP.md](ROADMAP.md) for the implementation sequence.
