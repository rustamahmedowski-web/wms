from sqlalchemy import Column, Integer, String, Float, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class ProductCatalog(Base):
    __tablename__ = "product_catalog"

    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    sku = Column(String, nullable=True)
    unit = Column(String, nullable=False, default="шт")
    product_type = Column(String, nullable=True)
    category = Column(String, nullable=True)
    specification_id = Column(Integer, nullable=True)
    length_mm = Column(Float, nullable=True)
    width_mm = Column(Float, nullable=True)
    height_mm = Column(Float, nullable=True)
    weight_g = Column(Float, nullable=True)
    vat_rate = Column(Float, nullable=True)
    description = Column(String, nullable=True)
    image_filename = Column(String, nullable=True)
    archived = Column(Boolean, default=False)

    # 👇 СВЯЗЬ С ПРОИЗВОДСТВЕННОЙ ЕДИНИЦЕЙ
    production_item_id = Column(Integer, ForeignKey("production_catalog.id"), nullable=True)
    production_item = relationship("ProductionItem")

class ProductStock(Base):
    __tablename__ = "product_stock"

    id = Column(Integer, primary_key=True)
    product_id = Column(Integer, ForeignKey("product_catalog.id"), nullable=False)
    quantity = Column(Float, default=0)
