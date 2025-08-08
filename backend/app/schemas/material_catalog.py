from pydantic import BaseModel

class MaterialCreate(BaseModel):
    name: str
    category: str = "сырьё"

class MaterialCatalogCreate(BaseModel):  # 👈 нужен для редактирования
    name: str
    category: str

class MaterialOut(MaterialCreate):
    id: int

    class Config:
        from_attributes = True
