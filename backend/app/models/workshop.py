# models/workshop.py
from sqlalchemy import Column, Integer, String, ForeignKey, Float, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base

class Workshop(Base):
    __tablename__ = "workshops"
    id = Column(Integer, primary_key=True)
    name = Column(String, unique=True, nullable=False)

class WorkshopStock(Base):
    __tablename__ = "workshop_stock"
    id = Column(Integer, primary_key=True)
    workshop_id = Column(Integer, ForeignKey("workshops.id"), nullable=False)
    product_id = Column(Integer, ForeignKey("product_catalog.id"), nullable=True)
    material_id = Column(Integer, ForeignKey("material_catalog.id"), nullable=True)
    quantity = Column(Float, default=0)

    workshop = relationship("Workshop")

class WorkshopMovement(Base):
    __tablename__ = "workshop_movements"
    id = Column(Integer, primary_key=True)
    from_workshop_id = Column(Integer, ForeignKey("workshops.id"), nullable=True)
    to_workshop_id = Column(Integer, ForeignKey("workshops.id"), nullable=False)
    product_id = Column(Integer, ForeignKey("product_catalog.id"), nullable=True)
    material_id = Column(Integer, ForeignKey("material_catalog.id"), nullable=True)
    quantity = Column(Float, nullable=False)
    comment = Column(String, nullable=True)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())

    from_workshop = relationship("Workshop", foreign_keys=[from_workshop_id])
    to_workshop = relationship("Workshop", foreign_keys=[to_workshop_id])

class ProductionEvent(Base):
    __tablename__ = "production_events"
    id = Column(Integer, primary_key=True)
    workshop_id = Column(Integer, ForeignKey("workshops.id"), nullable=False)
    specification_id = Column(Integer, ForeignKey("specifications.id"), nullable=False)
    output_product_id = Column(Integer, ForeignKey("product_catalog.id"), nullable=False)
    output_quantity = Column(Float, nullable=False)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())

    workshop = relationship("Workshop")
