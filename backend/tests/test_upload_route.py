import sys
import types
import unittest
from types import SimpleNamespace

from fastapi import FastAPI
from fastapi.testclient import TestClient


class RecordingIngestionService:
    def __init__(self):
        self.documents = None

    def ingest_documents(self, documents):
        self.documents = documents
        return SimpleNamespace(
            num_documents=len(documents),
            num_chunks=len(documents),
        )


ingestion_service = RecordingIngestionService()
dependencies = types.ModuleType("api.dependencies")
dependencies.get_ingestion_service = lambda: ingestion_service
dependencies.get_filtering_service = lambda: None
dependencies.get_rag_service = lambda: None
previous_dependencies = sys.modules.get("api.dependencies")
sys.modules["api.dependencies"] = dependencies

from api.routes import router  # noqa: E402
sys.modules.pop("api.routes", None)

if previous_dependencies is None:
    sys.modules.pop("api.dependencies", None)
else:
    sys.modules["api.dependencies"] = previous_dependencies


class UploadRouteTests(unittest.TestCase):
    def setUp(self):
        ingestion_service.documents = None
        app = FastAPI()
        app.include_router(router)
        self.client = TestClient(app)

    def tearDown(self):
        self.client.close()

    def test_multiple_files_are_parsed_and_ingested_as_one_batch(self):
        response = self.client.post(
            "/ingest_upload",
            files=[
                ("files", ("notes.txt", b"plain text", "text/plain")),
                ("files", ("facts.json", b'{"topic":"RAG"}', "application/json")),
            ],
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["data"]["num_documents"], 2)
        self.assertEqual(response.json()["data"]["files"], ["notes.txt", "facts.json"])
        self.assertEqual(
            [doc.page_content for doc in ingestion_service.documents],
            ["plain text", '{\n  "topic": "RAG"\n}'],
        )

    def test_invalid_file_returns_400_without_ingesting_batch(self):
        response = self.client.post(
            "/ingest_upload",
            files=[("files", ("notes.doc", b"legacy Word", "application/msword"))],
        )

        self.assertEqual(response.status_code, 400)
        self.assertIn("Unsupported file type", response.json()["detail"])
        self.assertIsNone(ingestion_service.documents)


if __name__ == "__main__":
    unittest.main()
