from sqlalchemy import Column, Integer, Float, String, DateTime, Boolean, Text
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

Base = declarative_base()

class Sale(Base):
    __tablename__ = "sales"
    id = Column(Integer, primary_key=True, index=True)
    date = Column(DateTime, default=datetime.utcnow)
    product = Column(String(200))
    category = Column(String(100))
    revenue = Column(Float)
    quantity = Column(Integer)
    region = Column(String(100))
    customer_id = Column(Integer)
    created_at = Column(DateTime, default=datetime.utcnow)

class Customer(Base):
    __tablename__ = "customers"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200))
    email = Column(String(200), unique=True)
    segment = Column(String(100))  # SMB, Enterprise, etc.
    lifetime_value = Column(Float, default=0.0)
    churn_risk = Column(Float, default=0.0)  # 0-1 probability
    joined_date = Column(DateTime, default=datetime.utcnow)
    is_active = Column(Boolean, default=True)

class Forecast(Base):
    __tablename__ = "forecasts"
    id = Column(Integer, primary_key=True, index=True)
    forecast_date = Column(DateTime)
    predicted_revenue = Column(Float)
    actual_revenue = Column(Float, nullable=True)
    confidence_lower = Column(Float)
    confidence_upper = Column(Float)
    model_name = Column(String(100))
    created_at = Column(DateTime, default=datetime.utcnow)

class KPISnapshot(Base):
    __tablename__ = "kpi_snapshots"
    id = Column(Integer, primary_key=True, index=True)
    snapshot_date = Column(DateTime, default=datetime.utcnow)
    total_revenue = Column(Float)
    total_orders = Column(Integer)
    avg_order_value = Column(Float)
    new_customers = Column(Integer)
    churn_rate = Column(Float)
    notes = Column(Text, nullable=True)
