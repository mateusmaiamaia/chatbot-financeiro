import re
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app import crud, schemas
from app.dependencies import get_db

router = APIRouter()

@router.post("/{user_id}", response_model=schemas.Transaction)
def process_chat_message(
    user_id: int,
    message: schemas.TransactionCreate, # Usaremos o schema por enquanto
    db: Session = Depends(get_db)
):
    return crud.create_user_transaction(db=db, transaction=message, user_id=user_id)