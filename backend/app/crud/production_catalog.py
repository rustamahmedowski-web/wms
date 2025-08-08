# ✅ crud/production_catalog.py
from sqlalchemy.orm import Session
from app.models.production_catalog import ProductionItem
from app.schemas.production_catalog import ProductionItemCreate

def create_production_item(db: Session, data: ProductionItemCreate):
    item = ProductionItem(
        name=data.name,
        category=data.category
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

def get_all_production_items(db: Session):
    return db.query(ProductionItem).all()
