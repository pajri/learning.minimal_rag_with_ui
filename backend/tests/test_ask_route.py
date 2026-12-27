import json
import sys
import types
import unittest

from api.schemas.ask_request import AskRequest
from application.dto.filtering_dto import (
    FilterDecision,
    FilterOutcome,
    OutputFilterOutcome,
)
from application.dto.rag_dto import RagResult
from langchain_core.documents import Document


class RecordingFilteringService:
    def __init__(self):
        self.input_outcome = FilterOutcome(
            decision=FilterDecision.PASS,
            filtered_text="normalized question",
        )
        self.output_outcome = OutputFilterOutcome(valid=True)
        self.checked_output = None

    def check_input(self, question):
        self.checked_input = question
        return self.input_outcome

    def check_output(self, answer):
        self.checked_output = answer
        return self.output_outcome


class RecordingRagService:
    def __init__(self):
        self.result = RagResult(question="normalized question", answer="An answer.")
        self.questions = []

    def ask(self, question):
        self.questions.append(question)
        return self.result


filtering_service = RecordingFilteringService()
rag_service = RecordingRagService()
dependencies = types.ModuleType("api.dependencies")
dependencies.get_ingestion_service = lambda: None
dependencies.get_filtering_service = lambda: filtering_service
dependencies.get_rag_service = lambda: rag_service
previous_dependencies = sys.modules.get("api.dependencies")
sys.modules["api.dependencies"] = dependencies

from api.routes import ask  # noqa: E402

sys.modules.pop("api.routes", None)
if previous_dependencies is None:
    sys.modules.pop("api.dependencies", None)
else:
    sys.modules["api.dependencies"] = previous_dependencies


class AskRouteTests(unittest.TestCase):
    def setUp(self):
        filtering_service.input_outcome = FilterOutcome(
            decision=FilterDecision.PASS,
            filtered_text="normalized question",
        )
        filtering_service.output_outcome = OutputFilterOutcome(valid=True)
        filtering_service.checked_output = None
        rag_service.result = RagResult(
            question="normalized question",
            answer="An answer.",
        )
        rag_service.questions = []

    def call_route(self, question="What is documented?"):
        return ask(
            AskRequest(question=question),
            rag_service=rag_service,
            filtering_service=filtering_service,
        )

    def test_success_returns_answer_and_source_documents(self):
        rag_service.result.source_documents = [
            Document(
                page_content="Relevant source passage.",
                metadata={"source": "notes.txt", "chunk": 0},
            )
        ]

        response = self.call_route()

        self.assertEqual(response.data.answer, "An answer.")
        self.assertEqual(
            [source.model_dump() for source in response.data.source_documents],
            [
                {
                    "page_content": "Relevant source passage.",
                    "metadata": {"source": "notes.txt", "chunk": 0},
                }
            ],
        )
        self.assertEqual(rag_service.questions, ["normalized question"])
        self.assertEqual(filtering_service.checked_output, "An answer.")

    def test_empty_rag_result_returns_no_context_answer_without_sources(self):
        rag_service.result = RagResult(
            question="normalized question",
            answer="",
            source_documents=[
                Document(page_content="Not relevant enough.", metadata={})
            ],
        )

        response = self.call_route("A question without a supported answer")

        self.assertEqual(
            response.data.answer,
            "I do not know the answer based on the provided context.",
        )
        self.assertEqual(response.data.source_documents, [])
        self.assertIsNone(filtering_service.checked_output)

    def test_safe_response_skips_rag(self):
        filtering_service.input_outcome = FilterOutcome(
            decision=FilterDecision.SAFE_RESPONSE,
            safe_message="A safe response.",
        )

        response = self.call_route("Help me")

        self.assertEqual(response.data.answer, "A safe response.")
        self.assertEqual(response.data.source_documents, [])
        self.assertEqual(rag_service.questions, [])

    def test_rejected_input_returns_http_400(self):
        filtering_service.input_outcome = FilterOutcome(
            decision=FilterDecision.REJECT,
            reason="Question rejected.",
        )

        response = self.call_route("bad request")

        self.assertEqual(response.status_code, 400)
        self.assertEqual(json.loads(response.body)["error"], "Question rejected.")
        self.assertEqual(rag_service.questions, [])

    def test_rejected_output_returns_safe_answer_without_sources(self):
        filtering_service.output_outcome = OutputFilterOutcome(
            valid=False,
            reason="Output rejected.",
        )
        rag_service.result.source_documents = [
            Document(page_content="Do not return this source.", metadata={})
        ]

        response = self.call_route("A question")

        self.assertEqual(response.data.source_documents, [])
        self.assertEqual(
            response.data.answer,
            "I’m unable to provide a response to that request.",
        )


if __name__ == "__main__":
    unittest.main()
