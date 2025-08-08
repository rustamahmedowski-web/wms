from sqlalchemy import Column, Integer, String
from app.database import Base

class Unit(Base):
    __tablename__ = "units"

    id = Column(Integer, primary_key=True, index=True)
    code = Column(String, unique=True, index=True)  # "шт", "л", "м"
    name = Column(String)  # "штука", "литр", "метр"