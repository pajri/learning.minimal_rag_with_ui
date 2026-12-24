# Next Steps — Phase 2

**Applies to:** Phase 2 — Architecture Finalization & Technical Design.  
**Phase status:** See [`ROADMAP.md`](../ROADMAP.md); that file is authoritative.

> This file is the actionable task list for the active phase. It does not duplicate the full roadmap or report implementation status. See [`CURRENT_STATE.md`](CURRENT_STATE.md) for verified facts.

## Objective

Complete the product/security decisions and technical designs needed to implement the multi-user RAG application without guessing important authorization, data-lifecycle, or session-security behavior. Do not begin Phase 3 implementation until Phase 2 exit criteria are satisfied and the project owner approves the transition.

## Ordered work plan

### A. KB ownership and document authorization policy

**Primary document:** [`ADR-001`](../decisions/ADR-001-kb-and-sharing.md)

Discuss options and trade-offs with the project owner, then record the selected decisions:
1. Who owns a KB, and whether ownership can be transferred.
2. What happens when a KB owner leaves or deletes their account.
3. Which membership roles exist and the exact capabilities of each role.
4. Whether direct document grants can expand access to non-members, only restrict inherited KB access, or support both allow and deny rules.
5. How membership permissions and direct document permissions interact; define precedence with concrete examples.
6. Whether a document can belong to one or multiple KBs.
7. How revocation affects active requests, caches, and previously retrieved content.
8. How document deletion and re-indexing remove or invalidate Chroma chunks.
9. Whether inaccessible resources return 403 or 404 and why.

**Deliverable:** ADR-001 records explicit accepted decisions, rationale, consequences, and examples. Any intentionally deferred question is marked Open and has a safe implementation rule where necessary.

### B. Authentication and session security

**Primary document:** [`ADR-002`](../decisions/ADR-002-authentication-and-sessions.md)

Discuss options and trade-offs with the project owner, then finalize:
1. Access-token lifetime and refresh-token idle/absolute lifetime.
2. JWT issuer, audience, claims, signing algorithm, key storage, and key rotation.
3. Password hashing implementation and password policy.
4. Email verification, password reset, account recovery, and registration abuse controls.
5. Refresh rotation transaction behavior, reuse detection, and concurrent refresh behavior.
6. Session listing, individual revocation, logout, and logout-all requirements.
7. Cookie attributes for local and production environments.
8. CSRF defense and allowed CORS origins.

**Deliverable:** ADR-002 contains implementable security requirements and identifies any decisions intentionally deferred beyond the first release.

### C. Domain and relational data design

**Primary documents:** [`DOMAIN_MODEL.md`](../architecture/DOMAIN_MODEL.md), [`BACKEND_ARCHITECTURE.md`](../architecture/BACKEND_ARCHITECTURE.md)

1. Update the domain model based on accepted ADR-001 and ADR-002 decisions.
2. Define entities, relationships, ownership, lifecycle, and invariants.
3. Design PostgreSQL tables, keys, constraints, indexes, and deletion behavior.
4. Define repository ports and which layer owns each business rule.
5. Verify that the design preserves the existing Hexagonal Architecture.

**Deliverable:** Reviewed domain model and PostgreSQL schema design consistent with both ADRs.

### D. PostgreSQL and ChromaDB integration design

**Primary documents:** [`BACKEND_ARCHITECTURE.md`](../architecture/BACKEND_ARCHITECTURE.md), [`DOMAIN_MODEL.md`](../architecture/DOMAIN_MODEL.md)

1. Define stable document IDs and chunk IDs across PostgreSQL and ChromaDB.
2. Define required Chroma metadata, including document/KB identifiers needed for filtering.
3. Define how authorization scope is resolved from PostgreSQL and applied to candidate retrieval.
4. Define ingestion, update, delete, retry, re-index, and reconciliation flows.
5. Define behavior when PostgreSQL and ChromaDB disagree or one store is unavailable.
6. Ensure unauthorized content cannot enter the LLM prompt or be returned as a source.

**Deliverable:** Document/vector lifecycle and failure-recovery design, including security enforcement points.

### E. Target API contract

**Primary document:** [`API_CONTRACT.md`](../api/API_CONTRACT.md)

1. Keep current implemented endpoints separate from proposed target capabilities.
2. Define target authentication/session operations.
3. Define KB, membership, document, and sharing operations.
4. Define the permission-aware ask request and source response.
5. Specify authentication, authorization, request/response schemas, status codes, error codes, and pagination where relevant.
6. Cross-check target contracts against accepted ADRs and the domain model.

**Deliverable:** An implementable target API contract. Candidate paths remain Proposed until approved.

### F. Repository and validation readiness

1. Inspect the actual branch and `git status` in the working repository. Do not stage, reset, or discard changes without explicit approval.
2. Verify ignore rules for `.env`, local `.env.*`, Chroma persistence, model files, caches, and generated archives.
3. If real credentials were included in a shared archive, rotate them.
4. Record reproducible environment setup and backend validation commands.
5. Establish a minimal automated test foundation; zero discovered tests must not be described as coverage.
6. Determine a safe way to verify FastAPI startup without unintended heavyweight model initialization/downloads.

**Deliverable:** Known Git/repository state, safe repository hygiene, and a reproducible validation baseline.

## Phase 2 completion checklist

- [ ] ADR-001 decisions required for implementation are accepted.
- [ ] ADR-002 decisions required for implementation are accepted.
- [ ] `DOMAIN_MODEL.md` matches the accepted ADRs.
- [ ] PostgreSQL schema and migration design are reviewed.
- [ ] PostgreSQL–ChromaDB lifecycle and recovery design are documented.
- [ ] Authorization enforcement points are explicit: vector retrieval, prompt assembly, and source return.
- [ ] `API_CONTRACT.md` defines the agreed target API behavior.
- [ ] Existing implemented API behavior remains accurately documented.
- [ ] Repository safety and validation baseline are checked or explicitly recorded as accepted blockers with an owner and plan.
- [ ] `ARCHITECTURE_DECISIONS.md` and affected architecture documents reflect accepted decisions.
- [ ] Project owner approves moving to Phase 3.

## First task

Start Workstream A, item 1: **Who owns a Knowledge Base, and can ownership be transferred?** Present options and trade-offs to the project owner. Do not choose the policy on the owner's behalf. After the owner decides, record the decision and rationale in ADR-001 before propagating it into the domain model, database design, retrieval design, and API contract.
