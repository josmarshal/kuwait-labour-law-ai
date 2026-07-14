# UI/Backend Gap Analysis

## Overview
This document analyzes the gap between the existing backend architecture and the requirements for the UI/UX Master Prompt. 

While the core logical components (Retriever, Reranker, LLM Grounded Generator, NLI Verifier, Calculator, Web Monitor, and Document Ingestion) have been built as standalone Python modules, the actual REST API layer (FastAPI endpoints) and Pydantic schemas connecting these engines to the frontend are currently missing.

## Gap Analysis Table

| FEATURE | EXPECTED API | EXISTING API | STATUS | FRONTEND IMPACT | RECOMMENDED ACTION |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Chat / Ask the Law** | `POST /api/v1/chat` | None | ❌ Missing | Frontend cannot send queries or receive grounded answers, citations, or abstention states. | Create Pydantic schemas for ChatRequest/ChatResponse and implement endpoint bridging `search.py`, `reranker.py`, `llm.py`, and `verifier.py`. |
| **Session Facts** | `POST /api/v1/session/facts` | None | ❌ Missing | Frontend cannot store or retrieve user employment facts (salary, start dates) securely. | Implement a Redis-backed session manager and API endpoints for CRUD operations on case facts. |
| **Calculators** | `POST /api/v1/calculate/indemnity` | None | ❌ Missing | Frontend cannot request End-of-Service or Annual Leave calculations. | Expose `KuwaitLabourCalculator` via FastAPI endpoints with strict input validation. |
| **Legal Sources/Explorer**| `GET /api/v1/sources` <br> `GET /api/v1/articles/{id}` | None | ❌ Missing | Frontend cannot browse laws, view articles, or retrieve source metadata. | Implement endpoints to query Qdrant/PostgreSQL for available documents and article content. |
| **Citation Viewer** | `GET /api/v1/citations/{id}` | None | ❌ Missing | Frontend cannot fetch the surrounding context or exact passages for citations. | Implement citation retrieval endpoint fetching exact chunks from Qdrant. |
| **Admin: Source Sync** | `GET /api/v1/admin/sync-status` | None | ❌ Missing | Admin dashboard cannot display website monitor changes. | Expose `WebSourceMonitor` status and pending changes via protected admin APIs. |
| **Admin: RAG Health** | `GET /api/v1/admin/health` | `/health` (Basic) | ⚠️ Partial | Missing RAG-specific metrics (Recall@K, chunk counts). | Expand health endpoint to query Qdrant collection stats and LLM availability. |

## Conclusion
Before the UI can fully function with live data, the FastAPI routing layer must be implemented. However, the frontend UI development can proceed in parallel by defining the strict TypeScript interfaces (matching the expected Pydantic schemas) and using development fixtures until the API is wired up.
