from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import workshop as schemas
from app.models import workshop as models
from fastapi import HTTPException


router = APIRouter(prefix="/workshops", tags=["Workshops"])



# --- Цехи ---
@router.post("/", response_model=schemas.WorkshopOut)
def create_workshop(data: schemas.WorkshopCreate, db: Session = Depends(get_db)):
    workshop = models.Workshop(name=data.name)
    db.add(workshop)
    db.commit()
    db.refresh(workshop)
    return workshop

@router.get("/", response_model=list[schemas.WorkshopOut])
def list_workshops(db: Session = Depends(get_db)):
    return db.query(models.Workshop).all()


# --- Перемещения ---
@router.post("/move", response_model=schemas.WorkshopMovementOut)
def move_item(data: schemas.WorkshopMovementBase, db: Session = Depends(get_db)):
    move = models.WorkshopMovement(**data.dict())
    db.add(move)
    db.commit()
    db.refresh(move)
    return move


# --- Производство ---
@router.post("/produce", response_model=schemas.ProductionEventOut)
def produce(data: schemas.ProductionEventCreate, db: Session = Depends(get_db)):
    event = models.ProductionEvent(**data.dict())
    db.add(event)
    db.commit()
    db.refresh(event)
    return event


@router.get("/{workshop_id}/stock", response_model=list[schemas.WorkshopStockOut])
def get_stock_for_workshop(workshop_id: int, db: Session = Depends(get_db)):
    workshop = db.query(models.Workshop).filter_by(id=workshop_id).first()
    if not workshop:
        raise HTTPException(status_code=404, detail="Workshop not found")

    stock_items = db.query(models.WorkshopStock).filter_by(workshop_id=workshop_id).all()
    return stock_items