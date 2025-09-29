from fastapi import FastAPI
from app import models
from app.database import engine
from app.api.router import api_router

models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Assistente Financeiro Pessoal",
    description="Uma API para processar transações financeiras via chat.",
    version="1.0.0"
)

@app.get("/", tags=["Root"])
async def read_root():
    return {"status": "API está no ar!"}

app.include_router(api_router, prefix="/api/v1")