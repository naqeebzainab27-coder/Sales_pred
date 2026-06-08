from fastapi import APIRouter, Query
from app.services.data_service import generate_customer_data
import pandas as pd

router = APIRouter()

@router.get("/list")
def get_customers(limit: int = Query(20, ge=1, le=100)):
    df = generate_customer_data(100)
    return df.head(limit).to_dict(orient="records")

@router.get("/segments")
def get_customer_segments():
    df = generate_customer_data(100)
    result = df.groupby("segment").agg(
        count=("id", "count"),
        avg_ltv=("lifetime_value", "mean"),
        avg_churn_risk=("churn_risk", "mean")
    ).reset_index()
    result["avg_ltv"] = result["avg_ltv"].round(2)
    result["avg_churn_risk"] = result["avg_churn_risk"].round(3)
    return result.to_dict(orient="records")

@router.get("/churn-risk")
def get_high_churn_risk(threshold: float = Query(0.5, ge=0.0, le=1.0)):
    df = generate_customer_data(100)
    at_risk = df[df["churn_risk"] >= threshold].sort_values("churn_risk", ascending=False)
    return {
        "total_at_risk": len(at_risk),
        "customers": at_risk.head(10).to_dict(orient="records")
    }

@router.get("/clv-distribution")
def get_clv_distribution():
    df = generate_customer_data(100)
    bins = [0, 1000, 5000, 20000, 100000, float("inf")]
    labels = ["<1K", "1K-5K", "5K-20K", "20K-100K", "100K+"]
    df["clv_bucket"] = pd.cut(df["lifetime_value"], bins=bins, labels=labels)
    result = df.groupby("clv_bucket", observed=True).size().reset_index(name="count")
    return result.to_dict(orient="records")
