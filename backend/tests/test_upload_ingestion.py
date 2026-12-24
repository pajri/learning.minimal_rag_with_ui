import unittest

from langchain_core.documents import Document

from application.services.ingestion_service import IngestionService
from domain.ports.vector_store_port import VectorStorePort


class MemoryStore(VectorStorePort):
    def __init__(self):
        self.documents = []

    def similarity_search_with_score(self, query: str, k: int = 3):
        return []

    def add_documents(self, documents, ids):
        self.documents.extend(documents)

    def delete_all(self):
        self.documents.clear()

    def count(self):
        return len(self.documents)


class UploadIngestionTests(unittest.TestCase):
    def setUp(self):
        self.chunks = MemoryStore()
        self.questions = MemoryStore()
        self.service = IngestionService(self.chunks, self.questions)
        self.chunks.add_documents([Document(page_content="previous")], ids=["old"])
        self.questions.add_documents([Document(page_content="old mapping")], ids=["old-question"])

    def test_upload_replaces_existing_collections_and_returns_counts(self):
        result = self.service.ingest_documents(
            [Document(page_content="A sufficiently useful uploaded document with text.", metadata={"id": "new", "source": "notes.txt"})]
        )

        self.assertEqual(result.num_documents, 1)
        self.assertEqual(result.num_questions, 0)
        self.assertGreater(result.num_chunks, 0)
        self.assertEqual(self.questions.count(), 0)
        self.assertEqual(self.chunks.documents[0].metadata["source"], "notes.txt")

    def test_empty_batch_does_not_clear_existing_data(self):
        with self.assertRaises(ValueError):
            self.service.ingest_documents([])

        self.assertEqual(self.chunks.count(), 1)
        self.assertEqual(self.questions.count(), 1)


if __name__ == "__main__":
    unittest.main()
