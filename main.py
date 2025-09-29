from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from app import models
from app.database import engine
from app.api.router import api_router

models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Assistente Financeiro Pessoal",
    description="Uma API para processar transações financeiras via chat.",
    version="1.0.0"
)

# Monta a pasta 'static' para que os arquivos CSS e JS possam ser acessados
app.mount("/static", StaticFiles(directory="static"), name="static")
# Configura o diretório de templates para o HTML
templates = Jinja2Templates(directory="static")

# Inclui as rotas da nossa API (/api/v1/...)
app.include_router(api_router, prefix="/api/v1")

# Cria uma rota para a raiz ("/") que renderiza nosso arquivo HTML
@app.get("/", tags=["Client"])
async def serve_client(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})