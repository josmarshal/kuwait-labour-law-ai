import fitz

def extract_native_text(pdf_path: str) -> str:
    """
    Extract native text from a digital PDF.
    """
    doc = fitz.open(pdf_path)
    full_text = ""
    for i in range(len(doc)):
        page = doc[i]
        text = page.get_text()
        full_text += text + f"\n\n--- PAGE {i + 1} ---\n\n"
    return full_text

if __name__ == "__main__":
    import os
    sample_pdf = os.path.join(os.path.dirname(__file__), "..", "..", "STATE OF KUWAIT.pdf")
    if os.path.exists(sample_pdf):
        print("Extracting text from STATE OF KUWAIT.pdf...")
        text = extract_native_text(sample_pdf)
        print(text[:1000]) # Print first 1000 characters
