import re
from typing import List, Dict, Any

class LegalChunker:
    def __init__(self, language: str = 'en'):
        self.language = language
        
    def extract_articles(self, text: str) -> List[Dict[str, Any]]:
        """
        Splits legal text into individual articles.
        Returns a list of dictionaries with article metadata and content.
        """
        chunks = []
        
        # English matching: "Article 1", "Article 2", etc.
        # Arabic matching: "المادة 1", "المادة 2", etc.
        
        if self.language == 'en':
            pattern = r"(?i)(Article\s+\d+.*?)(?=\nArticle\s+\d+|\Z)"
        elif self.language == 'ar':
            pattern = r"(المادة\s+\d+.*?)(?=\nالمادة\s+\d+|\Z)"
        else:
            raise ValueError("Unsupported language for chunking")
            
        matches = re.finditer(pattern, text, re.DOTALL)
        
        for match in matches:
            content = match.group(1).strip()
            # Extract article number
            if self.language == 'en':
                num_match = re.search(r"(?i)Article\s+(\d+)", content)
            else:
                num_match = re.search(r"المادة\s+(\d+)", content)
                
            article_num = num_match.group(1) if num_match else "unknown"
            
            chunks.append({
                "article_number": article_num,
                "content": content,
                "language": self.language
            })
            
        return chunks

if __name__ == "__main__":
    sample_text = \"\"\"
Article 1
This is the first article of the law.

Article 2
This is the second article.
It has multiple lines.
\"\"\"
    chunker = LegalChunker('en')
    articles = chunker.extract_articles(sample_text)
    for a in articles:
        print(f"Num: {a['article_number']}, Content Length: {len(a['content'])}")
