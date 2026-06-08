from fastapi import APIRouter
from fastapi.responses import JSONResponse
from app.services.data_service import generate_sales_data, generate_customer_data
import pandas as pd

router = APIRouter()

@router.get("/executive-summary")
def get_executive_summary():
    sales_df = generate_sales_data(500)
    cust_df = generate_customer_data(100)
    sales_df["date"] = pd.to_datetime(sales_df["date"])
    best_month = sales_df.groupby(sales_df["date"].dt.month)["revenue"].sum().idxmax()
    months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
    return {
        "report_title": "Executive Summary Report",
        "highlights": [
            f"Total Revenue: ${round(sales_df['revenue'].sum(), 2):,.2f}",
            f"Total Orders: {len(sales_df)}",
            f"Best Performing Month: {months[best_month-1]}",
            f"Top Region: {sales_df.groupby('region')['revenue'].sum().idxmax()}",
            f"Active Customers: {int(cust_df['is_active'].sum())}",
            f"High Churn Risk Customers: {int((cust_df['churn_risk'] > 0.6).sum())}",
        ],
        "recommendations": [
            "Focus marketing in high-performing regions",
            "Implement re-engagement campaigns for at-risk customers",
            "Expand top product lines based on revenue contribution",
            "Review pricing strategy for low-margin categories",
        ]
    }
