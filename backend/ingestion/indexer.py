import os
from qdrant_client import QdrantClient
from qdrant_client.models import VectorParams, Distance, PointStruct
from sentence_transformers import SentenceTransformer
import uuid

# Configuration
QDRANT_HOST = os.getenv("QDRANT_HOST", "localhost")
QDRANT_PORT = int(os.getenv("QDRANT_PORT", 6333))
COLLECTION_NAME = "kuwait_labour_law"
EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL_NAME", "BAAI/bge-m3")

class LegalIndexer:
    def __init__(self):
        self.client = QdrantClient(host=QDRANT_HOST, port=QDRANT_PORT)
        # Using a smaller fast model if BAAI/bge-m3 is too large for local dev without GPU
        # In production, use the robust multilingual model.
        print(f"Loading embedding model: {EMBEDDING_MODEL}")
        self.model = SentenceTransformer(EMBEDDING_MODEL)
        self._ensure_collection()
        
    def _ensure_collection(self):
        """Creates the Qdrant collection if it doesn't exist."""
        collections = self.client.get_collections().collections
        if not any(c.name == COLLECTION_NAME for c in collections):
            # bge-m3 has an embedding size of 1024
            vector_size = self.model.get_sentence_embedding_dimension()
            self.client.create_collection(
                collection_name=COLLECTION_NAME,
                vectors_config=VectorParams(size=vector_size, distance=Distance.COSINE)
            )
            print(f"Created collection '{COLLECTION_NAME}' with vector size {vector_size}")
            
    def index_chunks(self, chunks: list, document_metadata: dict):
        """
        Embeds and indexes a list of article chunks into Qdrant.
        """
        points = []
        texts = [chunk["content"] for chunk in chunks]
        
        print(f"Generating embeddings for {len(texts)} chunks...")
        embeddings = self.model.encode(texts)
        
        for i, chunk in enumerate(chunks):
            point_id = str(uuid.uuid4())
            payload = {
                "article_number": chunk["article_number"],
                "content": chunk["content"],
                "language": chunk["language"],
                **document_metadata
            }
            
            points.append(PointStruct(
                id=point_id,
                vector=embeddings[i].tolist(),
                payload=payload
            ))
            
        print("Uploading points to Qdrant...")
        self.client.upsert(
            collection_name=COLLECTION_NAME,
            points=points
        )
        print("Indexing complete.")

if __name__ == "__main__":
    # Test script
    print("Indexer module ready.")
