# Frontend Architecture

## Status

`frontend/` is an independent Next.js App Router app for the general document RAG MVP. Source includes a document selection/indexing panel and a chat panel. Dependency installation, lint, typecheck, unit tests, and production build have passed; browser integration remains unverified.

## Responsibilities

- `app/page.tsx` presents the single-corpus workspace.
- `app/components/upload-panel.tsx` posts PDF, DOCX, JSON, and TXT files as multipart data to FastAPI `/ingest_upload` and reports results/errors.
- `app/components/assistant-panel.tsx` posts questions to `/ask` and presents answers and source passages.
- `NEXT_PUBLIC_RAG_API_URL` configures the FastAPI base URL; it is public configuration and must not contain secrets.

The backend owns extraction, chunking, ChromaDB writes, and RAG. Uploading a batch replaces the current corpus. No account, session, KB administration, or sharing UI is part of this MVP.
