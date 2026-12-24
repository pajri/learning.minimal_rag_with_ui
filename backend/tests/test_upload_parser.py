import io
import json
import unittest

from docx import Document as WordDocument
from pypdf import PdfWriter
from pypdf.generic import DecodedStreamObject, DictionaryObject, NameObject

from application.services.upload_parser import parse_upload


class UploadParserTests(unittest.TestCase):
    @staticmethod
    def make_text_pdf(text: str) -> bytes:
        writer = PdfWriter()
        page = writer.add_blank_page(width=300, height=200)
        font = DictionaryObject(
            {
                NameObject("/Type"): NameObject("/Font"),
                NameObject("/Subtype"): NameObject("/Type1"),
                NameObject("/BaseFont"): NameObject("/Helvetica"),
            }
        )
        font_reference = writer._add_object(font)
        page[NameObject("/Resources")] = DictionaryObject(
            {
                NameObject("/Font"): DictionaryObject(
                    {NameObject("/F1"): font_reference}
                )
            }
        )
        stream = DecodedStreamObject()
        escaped_text = text.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")
        stream.set_data(f"BT /F1 18 Tf 20 100 Td ({escaped_text}) Tj ET".encode())
        page[NameObject("/Contents")] = writer._add_object(stream)
        buffer = io.BytesIO()
        writer.write(buffer)
        return buffer.getvalue()

    def test_text_upload_extracts_utf8_text_and_filename(self):
        document = parse_upload("notes.txt", b"\xef\xbb\xbfhello document")

        self.assertEqual(document.page_content, "hello document")
        self.assertEqual(document.metadata["source"], "notes.txt")
        self.assertTrue(document.metadata["id"])

    def test_json_upload_indexes_readable_json(self):
        document = parse_upload("facts.json", b'{"topic":"RAG"}')

        self.assertEqual(json.loads(document.page_content), {"topic": "RAG"})

    def test_docx_upload_extracts_paragraph_text(self):
        buffer = io.BytesIO()
        word_document = WordDocument()
        word_document.add_paragraph("Word document text")
        word_document.save(buffer)

        document = parse_upload("notes.docx", buffer.getvalue())

        self.assertEqual(document.page_content, "Word document text")

    def test_pdf_without_text_is_rejected(self):
        buffer = io.BytesIO()
        writer = PdfWriter()
        writer.add_blank_page(width=300, height=200)
        writer.write(buffer)

        with self.assertRaisesRegex(ValueError, "No extractable text"):
            parse_upload("blank.pdf", buffer.getvalue())

    def test_pdf_upload_extracts_page_text(self):
        document = parse_upload("facts.pdf", self.make_text_pdf("PDF upload text"))

        self.assertIn("PDF upload text", document.page_content)

    def test_malformed_json_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "Could not read broken.json"):
            parse_upload("broken.json", b"{invalid")

    def test_unsupported_extension_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "Unsupported file type"):
            parse_upload("notes.doc", b"old Word format")


if __name__ == "__main__":
    unittest.main()
