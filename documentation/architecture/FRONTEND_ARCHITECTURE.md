# Frontend Architecture

## Status

Next.js is the selected MVP frontend, but no frontend source or package configuration exists yet.

## MVP responsibilities

- Present the portfolio owner's profile, CV, and selected projects.
- Provide a visitor-facing RAG chat over the portfolio knowledge corpus.
- Call FastAPI `/ask` directly and show the returned answer and source chunks.
- Handle loading, empty, and API-error states.

Keep the frontend independent from `backend/`. Authentication, session management, KB administration, and sharing screens are out of scope for this MVP.
