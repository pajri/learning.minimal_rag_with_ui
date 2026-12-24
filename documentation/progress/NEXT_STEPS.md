# Next Steps

See [ROADMAP.md](../ROADMAP.md) for the MVP sequence and [CURRENT_STATE.md](CURRENT_STATE.md) for verified facts.

## First task

Create the Next.js frontend foundation and a responsive portfolio page shell. Keep the page content easy to replace with the owner's final CV and project details. Do not add authentication, PostgreSQL, KB management, or sharing.

## After the page shell

1. Add the CV and project sections using owner-provided content.
2. Add a chat UI that calls the existing FastAPI `POST /ask` route directly.
3. Display answer and source chunks; show clear loading and error states.
4. Prepare portfolio knowledge data and ingest it through the existing backend workflow.
5. Verify the portfolio and RAG chat locally, then document deployment steps.

Do not claim a step is complete until its behavior has been checked. Do not modify the backend RAG behavior unless a concrete MVP requirement calls for it.
