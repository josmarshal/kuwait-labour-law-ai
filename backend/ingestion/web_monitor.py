import os
import hashlib
import requests
from bs4 import BeautifulSoup
from datetime import datetime

# Placeholder for database functions
def get_last_hash(url: str) -> str:
    return ""

def save_new_hash(url: str, content_hash: str, content: str):
    pass

class WebSourceMonitor:
    def __init__(self):
        self.headers = {
            "User-Agent": "KuwaitLabourLawAI/1.0 (Legal Information Retrieval System)"
        }
        
    def fetch_and_hash(self, url: str) -> dict:
        """
        Fetches webpage content, extracts text, and computes a SHA-256 hash.
        """
        try:
            response = requests.get(url, headers=self.headers, timeout=30)
            response.raise_for_status()
            
            # Use BeautifulSoup to extract text, ignoring scripts, styles, nav
            soup = BeautifulSoup(response.text, 'html.parser')
            for element in soup(["script", "style", "nav", "footer", "header"]):
                element.extract()
                
            main_content = soup.get_text(separator=' ', strip=True)
            
            # Generate SHA-256 hash
            content_hash = hashlib.sha256(main_content.encode('utf-8')).hexdigest()
            
            return {
                "url": url,
                "success": True,
                "hash": content_hash,
                "content": main_content,
                "timestamp": datetime.utcnow().isoformat()
            }
        except Exception as e:
            return {
                "url": url,
                "success": False,
                "error": str(e),
                "timestamp": datetime.utcnow().isoformat()
            }

    def check_for_updates(self, url: str):
        """
        Compares fetched hash against stored hash to detect changes.
        """
        result = self.fetch_and_hash(url)
        if not result["success"]:
            print(f"Error checking {url}: {result['error']}")
            return
            
        last_hash = get_last_hash(url)
        
        if last_hash != result["hash"]:
            print(f"CHANGE DETECTED for {url}")
            # Here we would log to database for ADMIN APPROVAL
            # before updating the vector index
            save_new_hash(url, result["hash"], result["content"])
        else:
            print(f"No changes detected for {url}")

if __name__ == "__main__":
    print("Web Source Monitor ready.")
