# Domain Model

## Status

The current code has a RAG pipeline context and ingestion/answer DTOs, but no persisted user, KB, document aggregate, sharing, or session domain model. The entities and relationships below are the **agreed target concepts**, not implemented classes or a finalized database schema.

## Agreed concepts

- **User**: registered account that owns or participates in KBs and has sessions.
- **KnowledgeBase (KB)**: primary document organization and sharing boundary. A KB has an owner and documents.
- **KB membership**: grants a user access at the KB level. Roles and exact capabilities remain open.
- **Document**: a source item within a KB, represented in the vector store by one or more chunks. Document-level permissions can further grant or restrict access.
- **Session**: one authenticated refresh-token session for a user. A user may have multiple active sessions.
- **Refresh token**: opaque bearer credential represented by a hash in PostgreSQL; rotation replaces the current valid token in that session.
- **Document chunk**: retrieval unit in ChromaDB, linked to its source document and KB through stable identifiers/metadata. Its metadata design is not finalized.

## Relationship sketch

```text
User 1 ── * Session
User * ── * KnowledgeBase (via membership; one owner per KB is expected, ownership transfer is open)
KnowledgeBase 1 ── * Document
User * ── * Document (via document-level permission)
Document 1 ── * Chunk (stored/indexed in ChromaDB)
```

This is a conceptual relationship map, not a proposed SQL DDL. Whether ownership is represented as a special membership, how direct document grants interact with KB membership, and whether explicit deny rules exist are open.

## Authorization meaning (agreed)

A user's retrieval scope is the set of documents that user may read through KB membership and/or document-level permission, according to precedence rules still to be defined. FastAPI must derive that scope from trusted identity and authorization data. Client-supplied filters or Chroma metadata alone are not an authorization authority. Retrieval must not put unauthorized text into model context or return it as a source.

## Existing code mapping

| Existing concept | Current representation |
|---|---|
| Source document | LangChain `Document`, initially metadata `id` and text from ingestion JSON |
| Chunk | LangChain `Document` with `id` and generated `chunk_id` metadata |
| Question mapping | Chroma document with mapping ID and serialized `docs` metadata; ingested only |
| RAG execution state | `RagPipelineContext` with query, expanded queries, retrieved documents, prompts, answer, and error |
| Account, KB, grants, session | No implementation found |

The current ingestion replaces all rows in each Chroma collection. It does not assign ownership, associate documents to KBs, or preserve per-user isolation.

## Open model questions

See [ADR-001](../decisions/ADR-001-kb-and-sharing.md) and [CURRENT_STATE.md](../progress/CURRENT_STATE.md) for ownership, membership roles, direct permission semantics, and document/KB deletion behavior. The model should be finalized before designing migrations and authorization queries.
