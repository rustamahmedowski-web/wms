from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.warehouse import Warehouse
from app.schemas.warehouse import WarehouseOut
from typing import List

router = APIRouter(prefix="/warehouses", tags=["Warehouses"])

@router.get("/", response_model=List[WarehouseOut])
def get_warehouses(db: Session = Depends(get_db)):
    return db.query(Warehouse).all()
