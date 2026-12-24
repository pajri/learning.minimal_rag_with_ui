# ADR-001: Knowledge Bases and Sharing

- **Status:** Accepted architectural direction (provided by project owner); implementation absent.
- **Date:** 2026-12-24

## Context

The current RAG service ingests a single corpus into Chroma collections and has no ownership, KB, or sharing model. The full-stack application requires multiple users and permission-aware retrieval.

## Decision

1. Knowledge Base (KB) is the primary document organization model.
2. Sharing supports KB-level membership and document-level permissions.
3. RAG retrieval must enforce user and document access permissions.

## Consequences

- PostgreSQL should be the relational authority for users, KBs, documents, memberships, and document permissions; Chroma remains the vector retrieval store. The schema, stable IDs, and index synchronization are not defined by this ADR.
- FastAPI must derive authorization from authenticated identity and trusted persisted policy, and limit retrieval before text enters the LLM context or response.
- The Chroma adapter/port and ingestion flow need changes: current retrieval has no metadata filter and current ingestion deletes the whole collection.
- API/UI operations for KBs, membership, documents, and direct permissions need contracts before implementation.

## Not decided

- KB ownership representation and transfer/deletion behavior.
- Membership roles, permissions granted by each role, and invitation workflow.
- Whether document grants can expand access beyond KB membership, only narrow it, or support explicit deny.
- Precedence between membership and direct document permissions; handling of revoked access and already-running queries.
- Whether a document may belong to multiple KBs.
- How ACL changes and deletes propagate to chunks, and how to prevent stale or orphaned vectors from being exposed.
- Whether unauthorized resources return 403 or 404.

## References

[Domain model](../architecture/DOMAIN_MODEL.md) · [Backend architecture](../architecture/BACKEND_ARCHITECTURE.md) · [API contract](../api/API_CONTRACT.md)
