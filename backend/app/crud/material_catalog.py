from sqlalchemy.orm import Session
from app.models.material_catalog import MaterialCatalog
from app.schemas.material_catalog import MaterialCreate

def create_material(db: Session, data: MaterialCreate):
    mat = MaterialCatalog(name=data.name, category=data.category)
    db.add(mat)
    db.commit()
    db.refresh(mat)
    return mat

def get_all_materials(db: Session):
    return db.query(MaterialCatalog).all()