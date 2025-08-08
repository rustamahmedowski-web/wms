# app/api/unit.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.unit import UnitOut, UnitCreate
from app.crud.unit import get_all_units, create_unit

router = APIRouter(prefix="/units", tags=["units"])

@router.get("/", response_model=list[UnitOut])
def list_units(db: Session = Depends(get_db)):
    return get_all_units(db)

@router.post("/", response_model=UnitOut)
def add_unit(unit: UnitCreate, db: Session = Depends(get_db)):
    return create_unit(db, unit)