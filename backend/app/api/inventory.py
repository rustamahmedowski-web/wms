from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.inventory import InventoryCreate, InventoryOut
from app.crud.inventory import create_inventory

router = APIRouter(prefix="/inventory", tags=["Inventory"])

@router.post("/", response_model=InventoryOut)
def create(data: InventoryCreate, db: Session = Depends(get_db)):
    try:
        return create_inventory(db, data)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
