from pydantic import BaseModel
from typing import Optional, List
from datetime import date


class InventoryItemCreate(BaseModel):
    product_id: Optional[int] = None
    material_id: Optional[int] = None
    quantity: float
    unit: str


class InventoryCreate(BaseModel):
    warehouse_id: int
    date: date
    items: List[InventoryItemCreate]


class InventoryItemOut(InventoryItemCreate):
    id: int
    class Config:
        from_attributes = True


class InventoryOut(BaseModel):
    id: int
    warehouse_id: int
    date: date
    items: List[InventoryItemOut]

    class Config:
        from_attributes = True
