from pydantic import BaseModel

class RawMaterialOut(BaseModel):
    id: int
    name: str
    quantity: float
    unit: str

    class Config:
        orm_mode = True
