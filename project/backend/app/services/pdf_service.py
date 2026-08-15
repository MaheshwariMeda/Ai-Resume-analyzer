"""
Resume PDF text extraction using PyMuPDF (fitz).
Handles valid PDFs, empty PDFs, corrupted PDFs, and PDFs with little/no
extractable text (e.g. scanned images with no OCR layer).
"""
import fitz  # PyMuPDF


class PDFExtractionError(Exception):
    """Raised for any problem reading/extracting a resume PDF."""


MIN_USABLE_CHARACTERS = 40


def extract_text_from_pdf(file_bytes: bytes) -> str:
    if not file_bytes:
        raise PDFExtractionError("The uploaded file is empty.")

    try:
        doc = fitz.open(stream=file_bytes, filetype="pdf")
    except Exception as exc:  # PyMuPDF raises various low-level errors
        raise PDFExtractionError(
            "This PDF could not be opened. It may be corrupted or not a valid PDF."
        ) from exc

    if doc.page_count == 0:
        doc.close()
        raise PDFExtractionError("The PDF has no pages.")

    text_chunks = []
    try:
        for page in doc:
            text_chunks.append(page.get_text("text"))
    finally:
        doc.close()

    full_text = "\n".join(text_chunks).strip()

    if len(full_text) < MIN_USABLE_CHARACTERS:
        raise PDFExtractionError(
            "We couldn't find enough readable text in this PDF. "
            "If your resume is a scanned image, please upload a text-based PDF instead."
        )

    return full_text
