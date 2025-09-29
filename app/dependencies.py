# app/dependencies.py
from .database import SessionLocal

def get_db():
    """
    Função de dependência que cria e gerencia uma sessão de banco de dados por requisição.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()