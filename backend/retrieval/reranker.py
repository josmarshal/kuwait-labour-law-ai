from sentence_transformers import CrossEncoder
import os

# Default to a lightweight cross-encoder for dev, or robust bge-reranker for prod
RERANKER_MODEL = os.getenv("RERANKER_MODEL_NAME", "BAAI/bge-reranker-base")

class LegalReranker:
    def __init__(self):
        print(f"Loading reranker model: {RERANKER_MODEL}")
        self.model = CrossEncoder(RERANKER_MODEL)
        
    def rerank(self, query: str, retrieved_chunks: list, top_k: int = 5) -> list:
        """
        Reranks retrieved chunks using a cross-encoder to improve accuracy.
        """
        if not retrieved_chunks:
            return []
            
        # Create pairs of (query, chunk_content)
        pairs = [[query, chunk["payload"]["content"]] for chunk in retrieved_chunks]
        
        # Predict scores
        scores = self.model.predict(pairs)
        
        # Add scores to chunks and sort
        for i, chunk in enumerate(retrieved_chunks):
            chunk["rerank_score"] = float(scores[i])
            
        # Sort by rerank_score descending
        ranked_chunks = sorted(retrieved_chunks, key=lambda x: x["rerank_score"], reverse=True)
        
        # Return top_k
        return ranked_chunks[:top_k]

if __name__ == "__main__":
    print("Reranker module ready.")
