import fitz
import json
import os

pdf_files = [
    "Arabic Version.pdf",
    "Domestic worker law.pdf",
    "Private sector Labour law English version.pdf",
    "STATE OF KUWAIT.pdf"
]

results = []
for file in pdf_files:
    if not os.path.exists(file):
        continue
    
    doc = fitz.open(file)
    pages = len(doc)
    
    # check for text in first few pages
    has_text = False
    text_sample = ""
    for i in range(min(5, pages)):
        page_text = doc[i].get_text()
        if len(page_text.strip()) > 50:
            has_text = True
            text_sample += page_text + "\n"
            
    outline = doc.get_toc()
    
    results.append({
        "file": file,
        "pages": pages,
        "has_text": has_text,
        "outline_length": len(outline),
        "text_sample": text_sample[:200]
    })

print(json.dumps(results, indent=2))
