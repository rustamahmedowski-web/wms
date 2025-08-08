# app/crud/unit.py
from sqlalchemy.orm import Session
from app.models.unit import Unit
from app.schemas.unit import UnitCreate

def get_all_units(db: Session):
    return db.query(Unit).all()

def create_unit(db: Session, unit: UnitCreate):
    db_unit = Unit(code=unit.code, name=unit.name)
    db.add(db_unit)
    db.commit()
    db.refresh(db_unit)
    return db_unit