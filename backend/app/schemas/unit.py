# app/schemas/unit.py
from pydantic import BaseModel

class UnitBase(BaseModel):
    code: str
    name: str

class UnitCreate(UnitBase):
    pass

class UnitOut(UnitBase):
    id: int

    class Config:
        from_attributes = True 