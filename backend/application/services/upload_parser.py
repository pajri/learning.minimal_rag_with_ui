"""Text extraction for the MVP's supported upload formats."""

import io
import json
import uuid
from pathlib import Path

from docx import Document as WordDocument
from fastapi import HTTPException, UploadFile, status
from langchain_core.documents import Document
from pypdf import PdfReader


async def parse_upload(file: UploadFile) -> Document:
    filename = Path(file.filename or "upload").name
    extension = Path(filename).suffix.lower()
    content = await file.read()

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
        else:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Unsupported file type for {filename}. Use PDF, DOCX, JSON, or TXT.",
            )
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Could not read {filename}: {exc}",
        ) from exc

    if not text.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"No extractable text found in {filename}.",
        )
    return Document(
        page_content=text,
        metadata={"id": str(uuid.uuid4()), "source": filename},
    )
