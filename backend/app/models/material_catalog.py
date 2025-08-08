from sqlalchemy import Column, Integer, String
from app.database import Base

class MaterialCatalog(Base):
    __tablename__ = "material_catalog"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True, nullable=False)
    category = Column(String, nullable=False) 