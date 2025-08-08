from pydantic import BaseModel
from typing import Optional

class ProductionItemCreate(BaseModel):
    name: str
    category: str = "готовый продукт"  # или "полуфабрикат"
    description: Optional[str] = None

class ProductionItemOut(ProductionItemCreate):
    id: int

    class Config:
        orm_mode = True