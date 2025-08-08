from sqlalchemy.orm import Session
from app.models.raw_material import RawMaterial

def get_all_raw_materials(db: Session):
    return db.query(RawMaterial).all()