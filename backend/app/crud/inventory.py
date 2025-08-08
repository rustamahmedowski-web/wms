from sqlalchemy.orm import Session
from app.models.inventory import Inventory, InventoryItem
from app.schemas.inventory import InventoryCreate
from fastapi import HTTPException


def create_inventory(db: Session, data: InventoryCreate):
    inventory = Inventory(
        warehouse_id=data.warehouse_id,
        date=data.date
    )
    db.add(inventory)
    db.flush()

    for item in data.items:
        if not item.material_id and not item.product_id:
            raise HTTPException(status_code=400, detail="Каждая строка должна содержать либо product_id, либо material_id")

        if item.material_id and item.product_id:
            raise HTTPException(status_code=400, detail="Нельзя указывать оба: и material_id, и product_id")

        inv_item = InventoryItem(
            inventory_id=inventory.id,
            product_id=item.product_id,
            material_id=item.material_id,
            quantity=item.quantity,
            unit=item.unit
        )
        db.add(inv_item)

    db.commit()
    db.refresh(inventory)
    return inventory
