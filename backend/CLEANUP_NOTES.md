# Cleanup notes

This archive is a cleaned starting point, not a full architectural redesign.

## Removed
- `.env`: local credentials/configuration must not be distributed. Copy `.env.example` to `.env`.
- `chroma_db/`: machine-local generated vector database. It is recreated and populated by ingestion.
- All `__pycache__/` directories and `.pyc` files.
- Historical generated notebook exports (`*.xlsx` and `ragas_dataset*.json`). The notebook and source datasets remain.
- `claude_note.md`: stale refactoring status note describing files and steps that no longer match the codebase.
- `domain/pipeline/steps/chunk_filtering_step.py`: not wired into the pipeline; its distance filtering is already performed inside `ContextRetrievalStep`.
- `domain/models/document.py`: `ChunkMetadata` and `RetrievalResult` had no references.

## Code cleanup
- Removed unused vector-store dependency getters from the API wiring and unused imports in routes.
- Removed unused pipeline context fields and status assignments.
- Removed unused settings (`query_expansion_model`, `evaluation_model`, and the duplicate distance-threshold setting).
- Removed the unused `SELF_HARM_ANSWER` constant; the active canned response remains in `FilteringService`.
- Removed the unused `contexts` argument from `FilteringService.check_output`.
- Removed the unused question-store argument from the retrieval pipeline. The question collection is still populated by ingestion, but is not yet queried by the current retrieval flow.
- Added the missing explicit `pydantic-settings` dependency and removed the unused `nltk` dependency.

## Intentionally retained
- `DeepSeekProvider`: currently not selected by API wiring, but it is a concrete provider adapter and is retained as an available integration option.
- `console/inspect_db.py`, sample datasets, notebook source, and diagrams: useful development/research assets.
- `langchain-openai`: used by the research notebook even though the API's answer-generation path currently uses Ollama.

## Important limitations remain
- Authentication and document-level authorization are not implemented.
- Retrieval currently searches document chunks only; question-to-document mappings are ingested but not used for retrieval.
- Infrastructure objects are still initialized during import in `api.dependencies`; startup/lifespan initialization remains a separate architectural improvement.
- The existing ingestion flow intentionally clears both collections before loading data, matching the current test workflow.

## Validation performed
- Python source files passed `compileall` syntax compilation.
- Cleanup was based on source references and current runtime wiring; no live service/integration test was run.
