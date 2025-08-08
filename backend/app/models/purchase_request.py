from sqlalchemy import Column, Integer, String, Float
from app.database import Base

class PurchaseRequest(Base):
    __tablename__ = "purchase_requests"

    id = Column(Integer, primary_key=True, index=True)
    partner_name = Column(String, nullable=True)
    item_name = Column(String, nullable=False)
    quantity = Column(Float, nullable=False)
    unit = Column(String, nullable=False)
    total_cost = Column(Float, nullable=False)
    unit_price = Column(Float, nullable=False)  # рассчитывается автоматически
    note = Column(String, nullable=True)
