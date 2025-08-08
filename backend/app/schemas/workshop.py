from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class WorkshopBase(BaseModel):
    name: str

class WorkshopCreate(WorkshopBase):
    pass

class WorkshopOut(WorkshopBase):
    id: int
    class Config:
        from_attributes = True


class WorkshopStockBase(BaseModel):
    workshop_id: int
    product_id: Optional[int] = None
    material_id: Optional[int] = None
    quantity: float

class WorkshopStockOut(WorkshopStockBase):
    id: int
    class Config:
        orm_mode = True


class WorkshopMovementBase(BaseModel):
    from_workshop_id: Optional[int]
    to_workshop_id: int
    product_id: Optional[int] = None
    material_id: Optional[int] = None
    quantity: float
    comment: Optional[str] = None

class WorkshopMovementOut(WorkshopMovementBase):
    id: int
    timestamp: datetime
    class Config:
        orm_mode = True


class ProductionEventCreate(BaseModel):
    workshop_id: int
    specification_id: int
    output_product_id: int
    output_quantity: float

class ProductionEventOut(ProductionEventCreate):
    id: int
    timestamp: datetime
    class Config:
        orm_mode = True
