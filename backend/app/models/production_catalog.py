from sqlalchemy import Column, Integer, String
from app.database import Base

class ProductionItem(Base):
    __tablename__ = "production_catalog"

    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    category = Column(String, nullable=False)  # или "полуфабрикат"
