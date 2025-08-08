from sqlalchemy.orm import Session
from app.models import workshop as models
from app.schemas import workshop as schemas


# --- ЦЕХА ---
def create_workshop(db: Session, data: schemas.WorkshopCreate) -> models.Workshop:
    workshop = models.Workshop(name=data.name)
    db.add(workshop)
    db.commit()
    db.refresh(workshop)
    return workshop

def get_all_workshops(db: Session):
    return db.query(models.Workshop).all()


# --- ПЕРЕМЕЩЕНИЯ ---
def move_item_between_workshops(db: Session, data: schemas.WorkshopMovementBase) -> models.WorkshopMovement:
    move = models.WorkshopMovement(**data.dict())
    db.add(move)
    db.commit()
    db.refresh(move)
    return move


# --- ПРОИЗВОДСТВО ---
def create_production_event(db: Session, data: schemas.ProductionEventCreate) -> models.ProductionEvent:
    event = models.ProductionEvent(**data.dict())
    db.add(event)
    db.commit()
    db.refresh(event)
    return event

def update_workshop_stock(
    db: Session,
    workshop_id: int,
    product_id: int = None,
    material_id: int = None,
    delta: float = 0.0
):
    stock = db.query(models.WorkshopStock).filter_by(
        workshop_id=workshop_id,
        product_id=product_id,
        material_id=material_id
    ).first()

    if stock:
        stock.quantity += delta
    else:
        stock = models.WorkshopStock(
            workshop_id=workshop_id,
            product_id=product_id,
            material_id=material_id,
            quantity=delta
        )
        db.add(stock)

    db.commit()
    db.refresh(stock)
    return stock

def move_item_between_workshops(db: Session, data: schemas.WorkshopMovementBase):
    move = models.WorkshopMovement(**data.dict())
    db.add(move)

    # Вычесть из from_workshop (если указан)
    if data.from_workshop_id:
        update_workshop_stock(
            db,
            workshop_id=data.from_workshop_id,
            product_id=data.product_id,
            material_id=data.material_id,
            delta=-data.quantity
        )

    # Прибавить в to_workshop
    update_workshop_stock(
        db,
        workshop_id=data.to_workshop_id,
        product_id=data.product_id,
        material_id=data.material_id,
        delta=data.quantity
    )

    db.commit()
    db.refresh(move)
    return move