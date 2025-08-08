from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.purchase_request import PurchaseRequestCreate, PurchaseRequestOut
from app.crud.purchase_request import create_purchase_request, get_all_purchase_requests

router = APIRouter(prefix="/purchasing/requests", tags=["Заявки на закупку"])


@router.post("/purchasing/requests", response_model=PurchaseRequestOut)
def create(data: PurchaseRequestCreate, db: Session = Depends(get_db)):
    return create_purchase_request(db, data)


@router.get("/purchasing/requests", response_model=list[PurchaseRequestOut])
def read_all(db: Session = Depends(get_db)):
    return get_all_purchase_requests(db)
