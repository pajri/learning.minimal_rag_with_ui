import logging

from fastapi import FastAPI
from contextlib import asynccontextmanager

from api.cors import add_frontend_cors
from api.routes import router
from infrastructure.config import settings

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Starting application …")
    # Infrastructure singletons are initialised in api.dependencies at import
    # time; the lifespan hook simply bookends the process lifetime.
    logger.info("Application ready.")
    yield
    logger.info("Shutting down application.")


app = FastAPI(lifespan=lifespan)
add_frontend_cors(app, settings.frontend_origin)
app.include_router(router)
