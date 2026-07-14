# Kuwait Labour Law AI ⚖️

A production-ready, source-grounded, multilingual legal RAG system built specifically for Kuwait Labour Law (Private Sector & Domestic Workers). 

## What the System Does
- Retrieves exact legal text from Kuwait Law No. 6 of 2010 and related laws using a Hybrid Search architecture (Dense + BM25).
- Generates legally accurate answers in English, Arabic, Hindi, and more using a strict Grounded LLM pipeline.
- Performs exact mathematical calculations for End of Service Indemnity and Annual Leave using a deterministic Python engine (not LLM reasoning).
- Monitors external legal calculators for changes, requiring admin approval before updating the legal index.
- Enforces a zero-tolerance hallucination policy with claim-level NLI (Natural Language Inference) citation verification.

## What the System Does NOT Do
- It does **not** rely on general LLM memory. If the indexed PDFs do not contain the answer, the system abstains.
- It does **not** perform calculations using the LLM's text-generation abilities.
- It does **not** automatically merge conflicting legal claims.

## Architecture & RAG Workflow
1. **User Query** -> Detected for language and intent (Private vs Domestic).
2. **Hybrid Retrieval** -> Queries Qdrant Vector DB (SentenceTransformers `BAAI/bge-m3`) for chunked legal text.
3. **Reranker** -> Cross-encoder (`BAAI/bge-reranker`) re-orders chunks by highest relevance.
4. **Calculator Bypass** -> If math is needed, the `KuwaitLabourCalculator` engages using extracted facts.
5. **Generation** -> Ollama processes the exact `<LEGAL_EVIDENCE>` and strict system prompts to generate the response.
6. **Citation Verifier** -> NLI model validates that every generated claim is physically supported by the retrieved chunks.

## Installation

### Prerequisites
- Docker & Docker Compose
- Node.js & npm (for Frontend)
- Python 3.10+
- Tesseract-OCR (installed on host machine for `pytesseract`)

### Docker Deployment
```bash
docker-compose up -d
```
This boots up Qdrant (Vector DB), PostgreSQL (Audit/State), and Redis (Caching).

### Local Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Local Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## How to Ingest Documents
1. Place scanned PDFs in the root directory.
2. Run the OCR and Parser pipelines:
```bash
python backend/ingestion/ocr.py
python backend/ingestion/chunker.py
python backend/ingestion/indexer.py
```

## How to Run Tests
The evaluation suite contains deterministic checks and Red Team hallucination tests:
```bash
pytest backend/eval/test_rag.py
```

## Source Authority Policy
- **Tier 1**: Official Kuwait legislation.
- **Tier 2**: Locally hosted Arabic legal PDFs.
- **Tier 3**: Verified English translations (e.g., `STATE OF KUWAIT.pdf`).
- **Tier 6**: Informational calculators (Scheduled sync via `web_monitor.py`).

## Admin & Sync
The Next.js app contains a `/admin` route to review pending legal changes detected by the scheduled web scraper before they are embedded into the Qdrant database.
