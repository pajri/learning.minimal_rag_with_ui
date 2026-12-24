"""Text extraction for the MVP's supported upload formats."""

import io
import json
import uuid
from pathlib import Path

from docx import Document as WordDocument
from langchain_core.documents import Document
from pypdf import PdfReader


def parse_upload(filename: str, content: bytes) -> Document:
    """Extract text from one uploaded file without depending on the HTTP layer."""
    filename = Path(filename or "upload").name
    extension = Path(filename).suffix.lower()
    if extension not in {".pdf", ".docx", ".json", ".txt"}:
        raise ValueError(f"Unsupported file type for {filename}. Use PDF, DOCX, JSON, or TXT.")

    try:
        if extension == ".pdf":
            text = "\n\n".join(page.extract_text() or "" for page in PdfReader(io.BytesIO(content)).pages)
        elif extension == ".docx":
            word_doc = WordDocument(io.BytesIO(content))
            text = "\n".join(paragraph.text for paragraph in word_doc.paragraphs)
        elif extension == ".txt":
            text = content.decode("utf-8-sig")
        elif extension == ".json":
            value = json.loads(content.decode("utf-8-sig"))
            text = json.dumps(value, ensure_ascii=False, indent=2)
    except Exception as exc:
        raise ValueError(f"Could not read {filename}: {exc}") from exc

    if not text.strip():
        raise ValueError(f"No extractable text found in {filename}.")
    return Document(
        page_content=text,
        metadata={"id": str(uuid.uuid4()), "source": filename},
    )
