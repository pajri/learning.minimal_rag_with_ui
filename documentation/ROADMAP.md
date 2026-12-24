# MVP Roadmap

**Last reviewed:** 2026-12-24  
**Current status:** Portfolio UI is in progress; frontend source is present but dependency installation and build are unverified.

## Goal

Deliver a public CV/project portfolio with a RAG chat about the portfolio owner's experience. Keep FastAPI and its existing single-corpus RAG flow. Add a separate Next.js frontend. Multi-user accounts, KB sharing, PostgreSQL, and permission-aware retrieval are outside this MVP.

## Small implementation steps

| Step | Outcome | Status |
|---|---|---|
| 1. Portfolio UI | Responsive Next.js page shell for profile, CV, and selected projects | In Progress — source added; build unverified |
| 2. RAG chat | Browser chat calls FastAPI `/ask`, shows answers and returned sources, and handles API errors | Not Started |
| 3. Portfolio knowledge data | Prepare and ingest the owner's CV/project content using the existing single-corpus flow | Not Started |
| 4. MVP verification | Check the main portfolio and chat flows, document setup, and known limits | Not Started |
| 5. Publish demo | Choose a simple hosting setup and publish the portfolio and API | Not Started |

## Completion target

- Visitors can browse the portfolio on desktop and mobile.
- Visitors can ask questions about the portfolio and see answers with source material.
- Setup and configuration are documented, and known limitations are visible.
- The existing backend behavior is accurately described; no multi-user capability is implied.

Review this roadmap when scope changes. Do not add enterprise account, sharing, or operations work unless the MVP goal changes.
