from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class SpecificationItemCreate(BaseModel):
    material_id: Optional[int] = None
    component_id: Optional[int] = None
    quantity_per_unit: float
    unit: str

class SpecificationCreate(BaseModel):
    product_id: int
    sales_product_id: Optional[int] = None
    version: str = "1.0"
    status: str = "draft"
    bom_type: str = "production"  # production, repair, packaging
    note: Optional[str] = None
    created_by: Optional[str] = None
    items: List[SpecificationItemCreate]

class SpecificationItemOut(SpecificationItemCreate):
    id: int
    unit: str
    class Config:
        from_attributes = True


class SpecificationOut(BaseModel):
    id: int
    product_id: int
    sales_product_id: Optional[int] = None
    version: str
    status: str
    bom_type: str
    note: Optional[str]
    created_by: Optional[str]
    created_at: Optional[datetime]
    updated_at: Optional[datetime]
    items: List[SpecificationItemOut]

    class Config:
        from_attributes = True
