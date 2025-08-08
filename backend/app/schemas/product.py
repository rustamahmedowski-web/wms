from pydantic import BaseModel
from typing import Optional

class ProductCreate(BaseModel):
    name: str
    sku: Optional[str] = None
    unit: str
    product_type: Optional[str] = None
    category: Optional[str] = None
    specification_id: Optional[int] = None
    length_mm: Optional[float] = None
    width_mm: Optional[float] = None
    height_mm: Optional[float] = None
    weight_g: Optional[float] = None
    vat_rate: Optional[float] = None
    description: Optional[str] = None
    image_filename: Optional[str] = None
    production_item_id: Optional[int] = None

class ProductOut(ProductCreate):
    id: int

    class Config:
        orm_mode = True
