# ✅ api/production_catalog.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.production_catalog import ProductionItemCreate, ProductionItemOut
from app.crud.production_catalog import create_production_item, get_all_production_items
from fastapi import APIRouter, Depends, HTTPException
from app.models.production_catalog import ProductionItem



router = APIRouter(prefix="/production-catalog", tags=["Производимая продукция"])

@router.post("/", response_model=ProductionItemOut)
def create(data: ProductionItemCreate, db: Session = Depends(get_db)):
    return create_production_item(db, data)

@router.get("/", response_model=list[ProductionItemOut])
def read_all(db: Session = Depends(get_db)):
    return get_all_production_items(db)

# ✅ Обновление
@router.put("/{item_id}", response_model=ProductionItemOut)
def update_production_item(item_id: int, data: ProductionItemCreate, db: Session = Depends(get_db)):
    item = db.query(ProductionItem).filter_by(id=item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Продукт не найден")
    item.name = data.name
    item.category = data.category
    db.commit()
    db.refresh(item)
    return item

# ✅ Удаление
@router.delete("/{item_id}")
def delete_production_item(item_id: int, db: Session = Depends(get_db)):
    item = db.query(ProductionItem).filter_by(id=item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Продукт не найден")
    db.delete(item)
    db.commit()
    return {"message": "Удалено"}