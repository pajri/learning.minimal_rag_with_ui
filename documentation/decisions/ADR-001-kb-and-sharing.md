# ADR-001: KB Ownership and Sharing

- **Status:** Deferred; outside the general document RAG MVP.
- **Context:** This decision set was written for a multi-user RAG product. The current MVP is a local single-corpus document RAG app and does not need accounts, KB sharing, or permission-aware retrieval.
- **Decision:** Do not implement KB ownership, membership, document grants, or multi-user authorization as part of the MVP. Revisit this ADR only if the product scope changes to a multi-user service.
- **Historical direction:** The previously accepted ownership, role, sharing, revocation, and error-status policies remain available in repository history if a future product needs them. They are not current MVP requirements.

See [PROJECT_CONTEXT.md](../PROJECT_CONTEXT.md) for the active scope.
