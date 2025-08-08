from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.raw_material import RawMaterialOut
from app.crud.raw_material import get_all_raw_materials
from fastapi import HTTPException
from app import schemas
from app.models import workshop as models
from app.schemas import workshop as schemas


# app/api/routes.py
from fastapi import APIRouter
from app.api import (
    material_catalog,
    purchase_request,
    specification,
    product,
    production_catalog,
    workshop,
    raw_stock,
    unit,
    inventory,
		warehouse,

)
print("✅ routes.py загружен")  
router = APIRouter()


router.include_router(material_catalog.router)
router.include_router(purchase_request.router)
router.include_router(specification.router)
router.include_router(product.router)
router.include_router(production_catalog.router)
router.include_router(workshop.router)
router.include_router(raw_stock.router)
router.include_router(unit.router)
router.include_router(inventory.router)
router.include_router(warehouse.router)