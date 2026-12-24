# ADR-002: Authentication and Sessions

- **Status:** Deferred; outside the portfolio MVP.
- **Context:** This decision set was written for a multi-user RAG product. The portfolio MVP is public and uses the existing single-corpus backend.
- **Decision:** Do not add user registration, login, JWTs, refresh tokens, PostgreSQL sessions, or session management to the MVP. Revisit only if the product scope changes to require private or multi-user features.
- **Historical direction:** The previously accepted authentication and session direction is not an implementation requirement for the MVP.

See [PROJECT_CONTEXT.md](../PROJECT_CONTEXT.md) for the active scope.
