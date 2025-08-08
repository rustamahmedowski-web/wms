from sqlalchemy.orm import Session
from app.models.product import ProductCatalog, ProductStock
from app.schemas.product import ProductCreate, ProductOut

def create_product(db: Session, product_data: ProductCreate) -> ProductOut:
    # Передаём данные с возможным production_item_id
    product = ProductCatalog(**product_data.dict())
    db.add(product)
    db.commit()
    db.refresh(product)

    # Создаём запись в остатках
    stock = ProductStock(product_id=product.id, quantity=0)
    db.add(stock)
    db.commit()

    return product

def get_all_products(db: Session):
    return db.query(ProductCatalog).filter_by(archived=False).all()

def archive_product(db: Session, product_id: int):
    product = db.query(ProductCatalog).get(product_id)
    if product:
        product.archived = True
        db.commit()
