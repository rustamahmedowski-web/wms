from sqlalchemy.orm import Session
from app.models.purchase_request import PurchaseRequest
from app.schemas.purchase_request import PurchaseRequestCreate


def create_purchase_request(db: Session, data: PurchaseRequestCreate):
    unit_price = data.total_cost / data.quantity if data.quantity else 0.0
    db_item = PurchaseRequest(
        partner_name=data.partner_name,
        item_name=data.item_name,
        quantity=data.quantity,
        unit=data.unit,
        total_cost=data.total_cost,
        unit_price=unit_price,
        note=data.note,
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item


def get_all_purchase_requests(db: Session):
    return db.query(PurchaseRequest).all()
