# Project Roadmap

**Roadmap version:** 1.0  
**Last reviewed:** 2026-12-24  
**Current phase:** Phase 2 — Architecture Finalization & Technical Design  
**Current phase status:** In Progress

## 1. Purpose

This document is the authoritative overview of the project's phases, milestones, dependencies, and phase completion criteria. It answers:

- Where is the project in its lifecycle?
- What has already been completed?
- What phase is active now?
- What must be completed before moving to the next phase?

The active phase task list belongs in `progress/NEXT_STEPS.md`. Verified implementation facts and a concise completed-work summary belong in `progress/CURRENT_STATE.md`. Session-resumption instructions belong in `progress/HANDOFF.md`.

## 2. Phase summary

| Phase | Name | Status | Main outcome |
|---|---|---|---|
| 1 | Project Foundation & Existing-System Assessment | Completed | Existing repository and RAG backend assessed; migration and documentation baseline recorded. |
| 2 | Architecture Finalization & Technical Design | In Progress | Decisions, domain model, data design, authorization, integration, and target API contracts finalized. |
| 3 | Backend Foundation | Not Started | Backend has reliable configuration, PostgreSQL persistence, migrations, domain ports, and tested adapters. |
| 4 | Core RAG Product Features & Authorization | Not Started | KBs, documents, sharing, scoped ingestion, and permission-aware retrieval work end to end. |
| 5 | Frontend Development | Not Started | Independent Next.js application supports account, KB, document, and chat workflows through FastAPI. |
| 6 | Integration, Security & Quality Verification | Not Started | Full-stack behavior, authorization boundaries, failure cases, and performance are verified. |
| 7 | Deployment & Production Readiness | Not Started | Reproducible deployment, operations, monitoring, backup, and recovery are ready. |

A phase status may be changed only after its exit criteria are verified. A phase is not complete merely because its documents have been written.

## 3. Phase definitions

### Phase 1 — Project Foundation & Existing-System Assessment

**Status: Completed**

Purpose: understand the starting repository and record its current behavior before extending the product.

Scope and deliverables:
- Assess the existing RAG backend and repository structure.
- Record the existing FastAPI endpoints, ingestion behavior, retrieval flow, and integrations.
- Record the intended monorepo direction and preserve the existing Hexagonal Architecture.
- Create and audit the project documentation set.
- Separate verified implementation, agreed decisions, proposals, and open questions.

Completion evidence:
- Existing implementation is described in `PROJECT_CONTEXT.md`, architecture documents, and `API_CONTRACT.md`.
- Documentation audit findings and known validation limitations are recorded in `progress/CURRENT_STATE.md`.
- The project has an explicit roadmap and handoff process.

Limitations carried forward:
- The existing test discovery found zero tests.
- Full FastAPI startup and end-to-end behavior have not been verified in the latest audit.
- The Git working tree was reported as migration-shaped and uncommitted. Inspect it before staging or committing.

These limitations do not erase the assessment work; they are explicit readiness tasks to address before implementation work that depends on a stable baseline.

### Phase 2 — Architecture Finalization & Technical Design

**Status: In Progress**

Purpose: turn the agreed product direction into implementable, internally consistent technical designs before feature implementation.

Workstreams:
1. **Authorization and domain policy** — finalize KB ownership, membership roles, document grants, precedence, cardinality, revocation, deletion, and inaccessible-resource behavior.
2. **Authentication and session security** — finalize token lifetimes and validation, password handling, refresh rotation/replay/concurrency, session lifecycle, cookie/CSRF/CORS, registration, and recovery requirements.
3. **Relational data design** — design PostgreSQL entities, relationships, constraints, indexes, and migrations.
4. **Vector-store integration design** — define stable document/chunk identity, Chroma metadata, synchronization, retries, deletion, re-indexing, and reconciliation.
5. **API design** — specify target endpoint capabilities, request/response schemas, errors, authentication, authorization, and pagination where needed.
6. **Implementation readiness** — inspect Git state, exclude secrets/runtime artifacts, establish reproducible setup and validation commands, and decide the initial automated test foundation.

Primary documents:
- `decisions/ADR-001-kb-and-sharing.md`
- `decisions/ADR-002-authentication-and-sessions.md`
- `architecture/DOMAIN_MODEL.md`
- `architecture/BACKEND_ARCHITECTURE.md`
- `architecture/ARCHITECTURE.md`
- `api/API_CONTRACT.md`
- `ARCHITECTURE_DECISIONS.md`

Exit criteria:
- All decisions needed to implement authorization are explicit and accepted in ADR-001.
- All decisions needed to implement authentication/session behavior are explicit and accepted in ADR-002.
- Domain model and PostgreSQL schema design agree with those ADRs.
- PostgreSQL–ChromaDB lifecycle and failure/recovery behavior are specified.
- Target API contracts are sufficiently precise to implement and test.
- Repository safety and baseline validation tasks are either completed or explicitly documented as accepted blockers with an owner and plan.
- `CURRENT_STATE.md`, `NEXT_STEPS.md`, and this roadmap are updated to show the verified result.

### Phase 3 — Backend Foundation

**Status: Not Started**

Purpose: establish the backend infrastructure required by the product without yet treating all RAG product workflows as complete.

Expected scope:
- Configuration and secrets handling.
- PostgreSQL connection and lifecycle management.
- Database migration tooling.
- Domain models and repository ports.
- PostgreSQL adapters and repository tests.
- Shared error handling, logging, and dependency/lifespan initialization.

Exit criteria:
- Database migrations run reproducibly.
- Core persistence adapters have automated tests.
- Backend startup does not depend on accidental import-time heavyweight initialization.
- The foundation follows the accepted architecture and design documents.

### Phase 4 — Core RAG Product Features & Authorization

**Status: Not Started**

Purpose: implement the multi-user RAG domain and ensure data access is enforced throughout ingestion and retrieval.

Expected scope:
- Registration, login, refresh, logout, and session management.
- Current-user identity and FastAPI authentication/authorization dependencies.
- KB creation, ownership, membership, and role operations.
- Document lifecycle and document-level sharing.
- Scoped, repeatable ingestion and safe update/delete/re-index behavior.
- Permission-constrained vector retrieval.
- Authorization verification before prompt assembly and before source documents are returned.

Exit criteria:
- Required use cases and API routes are implemented.
- Unauthorized users cannot retrieve content through direct API calls, vector search, prompts, or citations.
- Positive and negative authorization cases have automated tests.

### Phase 5 — Frontend Development

**Status: Not Started**

Purpose: deliver the independent browser application using FastAPI as the API and security authority.

Expected scope:
- Independent Next.js application under `frontend/`.
- Typed API client and environment configuration.
- Registration, login, refresh, logout, and session-expiry behavior.
- KB, document, membership, sharing, and chat interfaces.
- Frontend tests for important user and session flows.

Exit criteria:
- Main user workflows operate against the agreed FastAPI contracts.
- Access tokens are held in memory, with refresh handled through the agreed HTTP-only cookie flow.
- Frontend does not make trusted authorization decisions.

### Phase 6 — Integration, Security & Quality Verification

**Status: Not Started**

Purpose: verify the integrated product rather than only individual components.

Expected scope:
- End-to-end tests across frontend, FastAPI, PostgreSQL, ChromaDB, and model services.
- Cross-user and cross-KB authorization tests.
- Refresh-token replay, concurrency, revocation, CSRF, CORS, and cookie tests.
- Failure/retry/reconciliation tests for relational and vector-store consistency.
- Performance, reliability, and security review.

Exit criteria:
- Critical end-to-end workflows pass in a production-like environment.
- Security and authorization acceptance criteria pass.
- Known limitations and residual risks are documented and accepted.

### Phase 7 — Deployment & Production Readiness

**Status: Not Started**

Purpose: prepare the system to run and be maintained safely in its target environment.

Expected scope:
- Hosting and deployment topology.
- HTTPS, secrets, CORS, cookie, database, and vector-store configuration.
- Health checks, structured logs, metrics, tracing, and alerts.
- Backup, restore, and disaster-recovery procedures.
- Deployment and rollback documentation.

Exit criteria:
- Deployment is reproducible.
- Backup and recovery have been exercised.
- Operational ownership, monitoring, and security configuration are documented.

## 4. Phase transition rules

1. The project owner and LLM agree on the phase's acceptance criteria before implementation begins.
2. The LLM records evidence for each completed deliverable; planned work is not evidence.
3. If an exit criterion is not met, keep the phase `In Progress` or mark it `Blocked` and explain why.
4. When a phase transition is approved, update this file, `progress/CURRENT_STATE.md`, `progress/NEXT_STEPS.md`, and `progress/HANDOFF.md` in the same task.
5. Do not silently skip phases. If the project owner intentionally changes scope or order, record the reason here and in the relevant ADR/decision record.
6. Phase status tracks project lifecycle; task status tracks individual work. Do not confuse the two.

## 5. Status vocabulary

- **Not Started** — no work has begun for the phase.
- **In Progress** — work is underway and exit criteria are not all satisfied.
- **Blocked** — progress cannot continue until a named dependency or decision is resolved.
- **Completed** — every exit criterion has been verified and evidence is recorded.
- **Deferred** — intentionally postponed by an explicit project decision.
