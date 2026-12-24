# Frontend Architecture

## Status

An initial Next.js App Router shell exists under `frontend/`. Dependency installation and build verification are pending.

## MVP responsibilities

- Present the portfolio owner's profile, CV, and selected projects.
- Provide a visitor-facing RAG chat over the portfolio knowledge corpus.
- Call FastAPI `/ask` directly and show the returned answer and source chunks.
- Handle loading, empty, and API-error states.

The current shell implements page structure, a project card, and editable profile/CV placeholders. The interactive RAG chat is a later step.

Keep the frontend independent from `backend/`. Authentication, session management, KB administration, and sharing screens are out of scope for this MVP.
