from fastapi import HTTPException
from sqlalchemy.orm import Session
from app.models.specification import Specification, SpecificationItem
from app.schemas.specification import SpecificationCreate

def create_specification(db: Session, data: SpecificationCreate):
    try:
        existing = db.query(Specification).filter_by(product_id=data.product_id).first()
        if existing:
            raise HTTPException(
                status_code=400,
                detail="Спецификация для этого продукта уже существует"
            )

        spec = Specification(
            product_id=data.product_id,
            sales_product_id=data.sales_product_id,
            note=data.note,
            version=data.version,
            status=data.status,
            bom_type=data.bom_type,
            created_by=data.created_by
        )
        db.add(spec)
        db.flush()

        for item in data.items:
            if not item.material_id and not item.component_id:
                raise HTTPException(status_code=400, detail="Каждая строка должна содержать либо material_id, либо component_id")
            if item.material_id and item.component_id:
                raise HTTPException(status_code=400, detail="Нельзя указывать оба: и material_id, и component_id")

            db_item = SpecificationItem(
                specification_id=spec.id,
                material_id=item.material_id,
                component_id=item.component_id,
                quantity_per_unit=item.quantity_per_unit,
                unit=item.unit
            )
            db.add(db_item)

        db.commit()
        db.refresh(spec)
        return spec

    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Ошибка при создании спецификации: {str(e)}")

def get_specification_by_product(db: Session, product_id: int):
    return db.query(Specification).filter_by(product_id=product_id).first()

def get_all_specifications(db: Session):
    return db.query(Specification).all()