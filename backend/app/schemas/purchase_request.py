from pydantic import BaseModel
from typing import Optional


class PurchaseRequestCreate(BaseModel):
    partner_name: Optional[str]
    item_name: str
    quantity: float
    unit: str
    total_cost: float
    note: Optional[str] = None


class PurchaseRequestOut(BaseModel):
    id: int
    partner_name: Optional[str]
    item_name: str
    quantity: float
    unit: str
    total_cost: float
    unit_price: float
    note: Optional[str]

    class Config:
        orm_mode = True
