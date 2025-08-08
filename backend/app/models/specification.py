from sqlalchemy import Column, Integer, Float, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class Specification(Base):
    __tablename__ = "specifications"

    id = Column(Integer, primary_key=True)

    # 🔧 Что мы производим (полуфабрикат или готовый продукт)
    product_id = Column(Integer, ForeignKey("production_catalog.id"), nullable=False)
    product = relationship("ProductionItem", foreign_keys=[product_id])

    # 🔧 Что мы продаём (если это готовый продукт)
    sales_product_id = Column(Integer, ForeignKey("product_catalog.id"), nullable=True)
    sales_product = relationship("ProductCatalog", foreign_keys=[sales_product_id])

    version = Column(String, default="1.0")
    status = Column(String, default="draft")
    bom_type = Column(String, default="production")  # production, repair, packaging
    note = Column(String, nullable=True)
    created_by = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    items = relationship("SpecificationItem", back_populates="specification", cascade="all, delete")


class SpecificationItem(Base):
    __tablename__ = "specification_items"

    id = Column(Integer, primary_key=True)
    specification_id = Column(Integer, ForeignKey("specifications.id"), nullable=False)

    # либо сырьё, либо компонент
    material_id = Column(Integer, ForeignKey("material_catalog.id"), nullable=True)
    component_id = Column(Integer, ForeignKey("production_catalog.id"), nullable=True)

    quantity_per_unit = Column(Float, nullable=False)

    specification = relationship("Specification", back_populates="items")
    material = relationship("MaterialCatalog", foreign_keys=[material_id])
    component = relationship("ProductionItem", foreign_keys=[component_id])
    unit = Column(String, nullable=False) 