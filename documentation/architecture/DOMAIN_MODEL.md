# MVP Domain Notes

The MVP has no persisted account, Knowledge Base, membership, or permission domain model. Its current backend works with source documents, chunks, and question mappings stored in ChromaDB.

| Concept | Current representation |
|---|---|
| Source document | LangChain `Document` loaded from ingestion data |
| Chunk | LangChain `Document` with source and generated chunk metadata |
| Question mapping | Chroma record with mapping ID and serialized document references; ingested but not used by `/ask` |
| RAG request state | `RagPipelineContext` used by pipeline steps |

For the general document RAG MVP, users can replace one corpus by uploading documents on any topic. User accounts, KB ownership, memberships, document grants, and sessions belong to a possible later multi-user product and are not MVP requirements.
