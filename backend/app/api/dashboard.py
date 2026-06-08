from fastapi import APIRouter
from app.services.data_service import generate_sales_data, generate_customer_data
import pandas as pd

router = APIRouter()

@router.get("/kpis")
def get_kpis():
    sales_df = generate_sales_data(500)
    cust_df = generate_customer_data(100)
    total_rev = sales_df["revenue"].sum()
    prev_rev = total_rev * 0.87  # simulate previous period
    return {
        "total_revenue": round(total_rev, 2),
        "revenue_growth_pct": round(((total_rev - prev_rev) / prev_rev) * 100, 1),
        "total_orders": len(sales_df),
        "avg_order_value": round(sales_df["revenue"].mean(), 2),
        "total_customers": len(cust_df),
        "active_customers": int(cust_df["is_active"].sum()),
        "avg_churn_risk": round(float(cust_df["churn_risk"].mean()), 3),
        "total_clv": round(float(cust_df["lifetime_value"].sum()), 2),
    }
