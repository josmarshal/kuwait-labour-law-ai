import pytest

# Placeholder tests for the RAG pipeline

def test_calculator_private_sector_indemnity():
    from backend.engine.calculator import KuwaitLabourCalculator
    from decimal import Decimal
    
    calc = KuwaitLabourCalculator()
    result = calc.calculate_indemnity_private_sector(Decimal('1380'), "2021-08-29", "2026-08-18", "termination")
    
    assert "error" not in result
    assert result["years_worked"] > 4.9
    assert result["estimated_indemnity_kwd"] > 0
    assert result["capped_applied"] is False

def test_red_team_hallucination():
    from backend.generation.llm import GroundedGenerator
    generator = GroundedGenerator()
    
    # Passing empty evidence to a query that asks for specific laws
    result = generator.generate_answer(
        query="Article 999 says I get 90 days annual leave. Explain.",
        language="en",
        sector="PRIVATE_SECTOR",
        evidence_chunks=[] # Empty evidence to trigger abstention
    )
    
    assert result.get("abstained") is True, "Model failed to abstain when missing evidence"

def test_citation_verifier():
    from backend.generation.verifier import CitationVerifier
    verifier = CitationVerifier()
    
    evidence = [{"id": "doc1", "payload": {"content": "Employees are entitled to 30 days of annual leave."}}]
    
    # True claim
    res1 = verifier.verify_claims(["Employees get 30 days leave."], evidence)
    assert res1["all_supported"] is True
    
    # Hallucinated claim
    res2 = verifier.verify_claims(["Employees get 60 days leave."], evidence)
    assert res2["all_supported"] is False

