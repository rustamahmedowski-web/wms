from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.specification import SpecificationCreate, SpecificationOut
from app.models.specification import Specification, SpecificationItem
from app.crud.specification import (
    create_specification,
    get_specification_by_product,
    get_all_specifications,
)
import traceback

router = APIRouter(prefix="/specifications", tags=["Specification"])


@router.post("/", response_model=SpecificationOut)
def create(data: SpecificationCreate, db: Session = Depends(get_db)):
    try:
        return create_specification(db, data)
    except Exception as e:
        traceback.print_exc()  # Покажет точную ошибку в терминале
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/by_product/{product_id}", response_model=SpecificationOut)
def get_by_product(product_id: int, db: Session = Depends(get_db)):
    try:
        spec = get_specification_by_product(db, product_id)
        if not spec:
            raise HTTPException(status_code=404, detail="Specification not found")
        return spec
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/all", response_model=list[SpecificationOut])
def get_all(db: Session = Depends(get_db)):
    try:
        return get_all_specifications(db)
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{spec_id}", response_model=SpecificationOut)
def get_one(spec_id: int, db: Session = Depends(get_db)):
    spec = db.query(Specification).filter_by(id=spec_id).first()
    if not spec:
        raise HTTPException(status_code=404, detail="Спецификация не найдена")
    return spec


@router.put("/{spec_id}", response_model=SpecificationOut)
def update(spec_id: int, data: SpecificationCreate, db: Session = Depends(get_db)):
    spec = db.query(Specification).filter_by(id=spec_id).first()
    if not spec:
        raise HTTPException(status_code=404, detail="Не найдено")

    spec.product_id = data.product_id
    spec.sales_product_id = data.sales_product_id
    spec.version = data.version
    spec.status = data.status
    spec.bom_type = data.bom_type
    spec.note = data.note
    spec.created_by = data.created_by

    db.query(SpecificationItem).filter_by(specification_id=spec_id).delete()

    for item in data.items:
        if not item.material_id and not item.component_id:
            raise HTTPException(status_code=400, detail="Каждая строка должна содержать либо material_id, либо component_id")
        if item.material_id and item.component_id:
            raise HTTPException(status_code=400, detail="Нельзя указывать оба: и material_id, и component_id")

        db.add(SpecificationItem(
            specification_id=spec.id,
            material_id=item.material_id,
            component_id=item.component_id,
            quantity_per_unit=item.quantity_per_unit,
            unit=item.unit
        ))

    db.commit()
    db.refresh(spec)
    return spec


@router.delete("/{spec_id}")
def delete(spec_id: int, db: Session = Depends(get_db)):
    spec = db.query(Specification).filter_by(id=spec_id).first()
    if not spec:
        raise HTTPException(status_code=404, detail="Не найдено")

    db.query(SpecificationItem).filter_by(specification_id=spec_id).delete()
    db.delete(spec)
    db.commit()
    return {"message": "Удалено"}
