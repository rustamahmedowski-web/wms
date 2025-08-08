# app/api/raw_stock.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.crud.raw_material import get_all_raw_materials
from app.schemas.raw_material import RawMaterialOut

router = APIRouter(prefix="/raw-stock", tags=["Сырьё"])

@router.get("/", response_model=list[RawMaterialOut])
def read_all(db: Session = Depends(get_db)):
    return get_all_raw_materials(db)