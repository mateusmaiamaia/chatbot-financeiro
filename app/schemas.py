from pydantic import BaseModel, EmailStr
from typing import List

class TransactionBase(BaseModel):
    description: str
    value: float

class TransactionCreate(TransactionBase):
    pass

class Transaction(TransactionBase):
    id: int
    owner_id: int

    class Config:
        from_attributes = True

class UserBase(BaseModel):
    email: EmailStr

class UserCreate(UserBase):
    pass

class User(UserBase):
    id: int
    transactions: List[Transaction] = []

    class Config:
        from_attributes = True