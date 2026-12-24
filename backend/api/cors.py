from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


def frontend_cors_options(frontend_origin: str) -> dict[str, object]:
    return {
        "allow_origins": [frontend_origin],
        "allow_credentials": False,
        "allow_methods": ["POST"],
        "allow_headers": ["Content-Type"],
    }


def add_frontend_cors(app: FastAPI, frontend_origin: str) -> None:
    """Allow the RAG frontend to make API POST requests, including file uploads."""
    app.add_middleware(CORSMiddleware, **frontend_cors_options(frontend_origin))
