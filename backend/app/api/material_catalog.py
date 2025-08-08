print("✅ ЗАГРУЖЕН: app/api/material_catalog.py")
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.material_catalog import MaterialCreate, MaterialOut, MaterialCatalogCreate
from app.crud.material_catalog import create_material, get_all_materials
from app.models import material_catalog as models
from sqlalchemy import text
import traceback

router = APIRouter(prefix="/material-catalog", tags=["Справочник сырья"])


@router.post("/", response_model=MaterialOut)
def create(data: MaterialCreate, db: Session = Depends(get_db)):
    return create_material(db, data)

@router.get("/", response_model=list[MaterialOut])
def read_all(db: Session = Depends(get_db)):
    return get_all_materials(db)

@router.put("/{material_id}")
def update_material(material_id: int, data: MaterialCatalogCreate, db: Session = Depends(get_db)):
    material = db.query(models.MaterialCatalog).filter_by(id=material_id).first()
    if not material:
        raise HTTPException(status_code=404, detail="Материал не найден")
    material.name = data.name
    material.category = data.category
    db.commit()
    return {"message": "Обновлено"}

@router.delete("/{material_id}")
def delete_material(material_id: int, db: Session = Depends(get_db)):
    material = db.query(models.MaterialCatalog).filter_by(id=material_id).first()
    if not material:
        raise HTTPException(status_code=404, detail="Материал не найден")

    # 🔒 Проверка: используется ли в остатках
    used_in_stock = db.query(models.MaterialStock).filter_by(material_id=material_id).first()
    if used_in_stock:
        raise HTTPException(
            status_code=400,
            detail="Нельзя удалить: материал используется в остатках"
        )
    used_in_workshop = db.query(models.WorkshopStock).filter_by(material_id=material_id).first()
    if used_in_workshop:
        raise HTTPException(
            status_code=400,
            detail="Нельзя удалить: материал используется в остатках цеха"
        )
    db.delete(material)
    db.commit()
    return {"message": "Удалено"}