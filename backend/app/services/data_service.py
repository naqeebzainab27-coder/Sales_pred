import numpy as np
import pandas as pd
from datetime import datetime, timedelta
import random

PRODUCTS = ["Laptop Pro", "Cloud Suite", "Analytics Bundle", "API Access",
            "Support Package", "Data Storage", "ML Toolkit", "BI Dashboard"]
CATEGORIES = ["Software", "Hardware", "Services", "Subscriptions"]
REGIONS = ["North", "South", "East", "West", "International"]
SEGMENTS = ["SMB", "Mid-Market", "Enterprise", "Startup"]

def generate_sales_data(n_records: int = 500) -> pd.DataFrame:
    np.random.seed(42)
    start_date = datetime.now() - timedelta(days=365)
    dates = [start_date + timedelta(days=random.randint(0, 365)) for _ in range(n_records)]
    data = {
        "date": dates,
        "product": [random.choice(PRODUCTS) for _ in range(n_records)],
        "category": [random.choice(CATEGORIES) for _ in range(n_records)],
        "revenue": np.random.lognormal(mean=8, sigma=1, size=n_records).round(2),
        "quantity": np.random.randint(1, 50, n_records),
        "region": [random.choice(REGIONS) for _ in range(n_records)],
        "customer_id": np.random.randint(1, 101, n_records),
    }
    return pd.DataFrame(data)

def generate_customer_data(n_customers: int = 100) -> pd.DataFrame:
    np.random.seed(42)
    data = {
        "id": range(1, n_customers + 1),
        "name": [f"Customer {i}" for i in range(1, n_customers + 1)],
        "email": [f"customer{i}@example.com" for i in range(1, n_customers + 1)],
        "segment": [random.choice(SEGMENTS) for _ in range(n_customers)],
        "lifetime_value": np.random.lognormal(mean=9, sigma=1.5, size=n_customers).round(2),
        "churn_risk": np.random.beta(2, 5, n_customers).round(3),
        "joined_days_ago": np.random.randint(30, 730, n_customers),
        "is_active": np.random.choice([True, False], n_customers, p=[0.85, 0.15]),
    }
    return pd.DataFrame(data)
