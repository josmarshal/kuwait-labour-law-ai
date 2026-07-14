import os
from pdf2image import convert_from_path
import pytesseract

def ocr_pdf(pdf_path: str, lang: str = 'ara+eng') -> str:
    """
    Extract text from a scanned PDF using OCR.
    """
    if not os.path.exists(pdf_path):
        raise FileNotFoundError(f"File not found: {pdf_path}")
        
    print(f"Starting OCR for {pdf_path} with language '{lang}'...")
    
    # Convert PDF to list of images
    try:
        images = convert_from_path(pdf_path)
    except Exception as e:
        raise RuntimeError(f"Error converting PDF to images: {e}")
        
    full_text = ""
    for i, img in enumerate(images):
        print(f"Processing page {i + 1}/{len(images)}...")
        # OCR the image
        text = pytesseract.image_to_string(img, lang=lang)
        full_text += text + f"\n\n--- PAGE {i + 1} ---\n\n"
        
    return full_text

if __name__ == "__main__":
    # Test script if run directly
    sample_pdf = os.path.join(os.path.dirname(__file__), "..", "..", "Arabic Version.pdf")
    if os.path.exists(sample_pdf):
        # Just process first page for testing
        images = convert_from_path(sample_pdf, first_page=1, last_page=1)
        text = pytesseract.image_to_string(images[0], lang='ara')
        print(text)
    else:
        print("Sample PDF not found for testing.")
