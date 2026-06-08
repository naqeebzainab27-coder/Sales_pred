from fastapi import APIRouter, Query
from app.services.ml_service import SalesForecastingService
from app.services.data_service import generate_sales_data
import pandas as pd

router = APIRouter()

@router.get("/summary")
def get_sales_summary():
    df = generate_sales_data(500)
    return {
        "total_revenue": round(df["revenue"].sum(), 2),
        "total_orders": len(df),
        "avg_order_value": round(df["revenue"].mean(), 2),
        "top_product": df.groupby("product")["revenue"].sum().idxmax(),
        "top_region": df.groupby("region")["revenue"].sum().idxmax(),
    }

@router.get("/by-category")
def get_sales_by_category():
    df = generate_sales_data(500)
    result = df.groupby("category")["revenue"].sum().reset_index()
    return result.to_dict(orient="records")

@router.get("/by-region")
def get_sales_by_region():
    df = generate_sales_data(500)
    result = df.groupby("region")["revenue"].sum().reset_index()
    return result.to_dict(orient="records")

@router.get("/monthly-trend")
def get_monthly_trend():
    df = generate_sales_data(500)
    df["date"] = pd.to_datetime(df["date"])
    df["month"] = df["date"].dt.to_period("M").astype(str)
    result = df.groupby("month")["revenue"].sum().reset_index()
    return result.to_dict(orient="records")

@router.get("/top-products")
def get_top_products(limit: int = Query(5, ge=1, le=20)):
    df = generate_sales_data(500)
    result = df.groupby("product")["revenue"].sum().nlargest(limit).reset_index()
    return result.to_dict(orient="records")

@router.get("/forecast")
def get_forecast(periods: int = Query(30, ge=7, le=90)):
    service = SalesForecastingService()
    df = generate_sales_data(500)
    df["date"] = pd.to_datetime(df["date"])
    daily = df.groupby("date")["revenue"].sum().reset_index()
    daily.columns = ["date", "revenue"]
    daily = daily.sort_values("date")
    last_revenue = float(daily["revenue"].iloc[-1])
    forecasts = service.forecast(periods=periods, last_revenue=last_revenue)
    return {"model": "ensemble", "periods": periods, "forecasts": forecasts}
