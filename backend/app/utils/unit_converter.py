from sqlalchemy.orm import Session
from app.crud.unit import get_unit_by_code
from fastapi import HTTPException

def convert_to_base(db: Session, value: float, unit_code: str) -> float:
    unit = get_unit_by_code(db, unit_code)
    if not unit:
        raise HTTPException(status_code=400, detail=f"Единица не найдена: {unit_code}")
    return value * unit.multiplier_to_base

def convert_between_units(db: Session, value: float, from_unit: str, to_unit: str) -> float:
    u_from = get_unit_by_code(db, from_unit)
    u_to = get_unit_by_code(db, to_unit)

    if not u_from or not u_to:
        raise HTTPException(status_code=400, detail="Одна из единиц не найдена")

    if u_from.base_unit != u_to.base_unit:
        raise HTTPException(status_code=400, detail="Единицы несовместимы (разные базовые)")

    base_value = value * u_from.multiplier_to_base
    return base_value / u_to.multiplier_to_base
