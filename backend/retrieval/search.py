import os
from typing import List, Dict, Any
from qdrant_client import QdrantClient
from qdrant_client.models import Filter, FieldCondition, MatchValue
from sentence_transformers import SentenceTransformer

QDRANT_HOST = os.getenv("QDRANT_HOST", "localhost")
QDRANT_PORT = int(os.getenv("QDRANT_PORT", 6333))
COLLECTION_NAME = "kuwait_labour_law"
EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL_NAME", "BAAI/bge-m3")

class HybridRetriever:
    def __init__(self):
        self.client = QdrantClient(host=QDRANT_HOST, port=QDRANT_PORT)
        self.model = SentenceTransformer(EMBEDDING_MODEL)
        
    def retrieve(self, query: str, top_k: int = 10, filters: Dict[str, Any] = None) -> List[Dict]:
        """
        Retrieves relevant legal chunks using dense vector search.
        In a full production environment, this would combine Vector Search with BM25 (Sparse Vectors).
        Qdrant supports hybrid search natively if sparse vectors are configured during collection creation.
        """
        # Embed the query
        query_vector = self.model.encode(query).tolist()
        
        # Build Qdrant filters if provided
        query_filter = None
        if filters:
            must_conditions = []
            for key, value in filters.items():
                must_conditions.append(
                    FieldCondition(
                        key=key,
                        match=MatchValue(value=value)
                    )
                )
            query_filter = Filter(must=must_conditions)
            
        # Execute search
        search_result = self.client.search(
            collection_name=COLLECTION_NAME,
            query_vector=query_vector,
            query_filter=query_filter,
            limit=top_k,
            with_payload=True
        )
        
        # Format results
        results = []
        for hit in search_result:
            results.append({
                "id": hit.id,
                "score": hit.score,
                "payload": hit.payload
            })
            
        return results

if __name__ == "__main__":
    print("Hybrid retriever initialized.")
