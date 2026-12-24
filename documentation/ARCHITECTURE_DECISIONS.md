# Architecture Decisions

## MVP decisions

- Keep the existing FastAPI RAG backend.
- Add a separate Next.js frontend with Chat and Upload context views for general document RAG.
- Accept PDF, DOCX, JSON, and TXT uploads and index them in the existing single corpus.
- Replace the corpus on each upload batch; no incremental ingestion in the MVP.
- Keep accounts, PostgreSQL, KB sharing, and authorization out of the MVP.

The deferred multi-user decisions are summarized in [ADR-001](decisions/ADR-001-kb-and-sharing.md) and [ADR-002](decisions/ADR-002-authentication-and-sessions.md); they are not current MVP requirements. See [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) and [ROADMAP.md](ROADMAP.md).
